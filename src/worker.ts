type AssetsBinding = {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
};

interface Env {
  ASSETS: AssetsBinding;
}

const SITEMAP_LINK_HEADER = '</sitemap.xml>; rel="describedby"; type="application/xml"';

// Some preview clients probe the first two bytes before loading a video.
// Static Assets can return the entire MP4 even for a range request.
async function previewVideo(request: Request, asset: Response) {
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range")?.match(/^bytes=(\d*)-(\d*)$/i);
  const validator = request.headers.get("If-Range");
  if (request.method !== "GET" || !range || (!range[1] && !range[2]) ||
      (validator && validator !== headers.get("ETag") && validator !== headers.get("Last-Modified"))) {
    return new Response(asset.body, { headers });
  }

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }

  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === "www.gustycube.com") {
      url.protocol = "https:";
      url.hostname = "gustycube.com";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    // Preserve the existing redirect on gustycube.com.
    if (url.pathname === "/projects/gusty-laboratories" || url.pathname === "/projects/gusty-laboratories/") {
      url.pathname = "/projects/gustyhost";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") ?? "";

    if (url.pathname === "/og-video.mp4" && response.status === 200 && contentType.startsWith("video/mp4")) {
      return previewVideo(request, response);
    }

    if (!response.ok || !contentType.includes("text/html")) {
      return response;
    }

    const headers = new Headers(response.headers);
    headers.append("Link", SITEMAP_LINK_HEADER);

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
