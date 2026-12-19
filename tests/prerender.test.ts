import { describe, expect, test } from 'bun:test';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { detailPages } from '../src/content/pages';
import { sitePaths, siteUrl, siteTitle, siteDescription } from '../src/content/site';

const build = resolve(import.meta.dir, '../build');
const fileFor = (path: string) => resolve(build, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
const readPage = (path: string) => readFileSync(fileFor(path), 'utf8');
const decode = (text: string) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'");

describe('prerendered website (run the build first)', () => {
  for (const path of sitePaths) {
    test(`${path} has its own content, canonical, schema, and working internal links`, () => {
      const html = readPage(path);
      const detail = detailPages.find((page) => page.path === path);
      const title = detail ? `${detail.title} - Bennett Schwartz` : siteTitle;
      const description = detail?.description ?? siteDescription;
      expect(decode(html.match(/<title>(.*?)<\/title>/s)![1])).toBe(title);
      expect(html).toContain(`<link rel="canonical" href="${siteUrl}${path}"`);
      expect(decode(html.match(/<meta name="description" content="([^"]*)"/)![1])).toBe(description);
      expect(html).toContain('<meta name="robots" content="index, follow"');
      for (const prefix of ['og', 'twitter']) {
        const tags = decode(html);
        expect(tags).toContain(`property="${prefix}:url" content="${siteUrl}${path}"`);
        expect(tags).toContain(`property="${prefix}:title" content="${title}"`);
        expect(tags).toContain(`property="${prefix}:description" content="${description}"`);
        expect(tags).toContain(`property="${prefix}:image" content="${siteUrl}/og-image.png"`);
      }
      expect(html).toContain(`property="og:video" content="${siteUrl}/og-video.mp4"`);
      expect(html).toContain(`property="twitter:player:stream" content="${siteUrl}/og-video.mp4"`);
      expect(html.match(/<main\b/g)).toHaveLength(1);
      expect(html).toContain('href="#main-content">Skip to content</a>');
      expect(html).toMatch(/<main\b[^>]*id="main-content" tabindex="-1"/i);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toContain('class="no-js"');
      expect(html).not.toMatch(/class="mask"/);
      expect(html).not.toMatch(/Iron Man|Gain Laboratories|gainlabs|in development|·/i);
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
      expect(schema['@graph'].some((entity: { url?: string }) => entity.url === `${siteUrl}${path}`)).toBe(true);
      if (detail) expect(decode(html)).toContain(detail.description);

      for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
        const href = decode(match[1]);
        if (!href.startsWith('/') && !href.startsWith('#')) continue;
        const target = new URL(href, `${siteUrl}${path}`);
        expect(existsSync(fileFor(target.pathname))).toBe(true);
        if (target.hash) expect(readPage(target.pathname)).toContain(`id="${target.hash.slice(1)}"`);
      }
    });
  }

  test('the build ships the social preview image and video', () => {
    expect(existsSync(resolve(build, 'og-image.png'))).toBe(true);
    expect(existsSync(resolve(build, 'og-video.mp4'))).toBe(true);
  });

  test('the homepage and profile metadata list political advocacy after software development', () => {
    const html = readPage('/');
    expect(html).toContain('Student, software developer, political advocate, and founder');
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    const profile = schema['@graph'].find((entity: { '@type': string }) => entity['@type'] === 'Person');
    expect(profile.jobTitle).toEqual(['Student', 'Software Developer', 'Political Advocate', 'Founder']);
  });

  test('the homepage links to all three areas without listing individual projects', () => {
    const html = readPage('/');
    const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)![1];
    expect([...main.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1])).toEqual([
      '/projects', '/competitions', 'https://politics.gustycube.com',
    ]);
    expect(main).toContain('Political Advocacy');
    expect(html).toContain('src="/avatar-pixel.png"');
    expect(existsSync(resolve(build, 'avatar-pixel.png'))).toBe(true);
    expect(main).not.toMatch(/Selected projects|Membrane|GustyHost|Veridity/i);
    expect(html).toContain('href="mailto:gc@gustycube.xyz"');
    expect(html).toContain('href="/about#experience"');
  });

  test('the project index links to the source and every project page', () => {
    const projects = readPage('/projects');
    expect(projects).toContain('href="https://github.com/BennettSchwartz/membrane"');
    for (const page of detailPages.filter((page) => page.path.startsWith('/projects/'))) {
      expect(projects).toContain(`href="${page.path}"`);
      expect(readPage(page.path)).toContain('href="/projects"');
    }
  });

  test('discovery files include every public page and omit the error page', () => {
    const sitemap = readFileSync(resolve(build, 'sitemap.xml'), 'utf8');
    const llms = readFileSync(resolve(build, 'llms.txt'), 'utf8');
    const robots = readFileSync(resolve(build, 'robots.txt'), 'utf8');
    expect(robots).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
    expect(robots).toContain('search=yes');
    expect(robots).toContain('ai-input=yes');
    for (const path of sitePaths) {
      expect(sitemap).toContain(`<loc>${siteUrl}${path}</loc>`);
      expect(llms).toContain(`](${siteUrl}${path})`);
    }
    expect(sitemap).not.toContain('/404');
    expect(llms).not.toContain('/404');
    const errorPage = readFileSync(resolve(build, '404.html'), 'utf8');
    expect(errorPage).toContain('Page not found');
    expect(errorPage).toContain('content="noindex, follow"');
  });
});
