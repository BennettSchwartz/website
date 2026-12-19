import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

// Draw in the illustration's coordinates so the stars and reflections stay
// aligned with the landscape through responsive resizing and cropping.
const width = 1585;
const height = 992;
const waterline = 746;

function drawSummitFlag(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save();
  // The summit is (1034, 255) in the skyline path below.
  ctx.translate(1034, 255);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#7d8a96';
  ctx.fillRect(-2, -133, 5, 135);
  ctx.fillStyle = '#d5dde6';
  ctx.fillRect(-2, -133, 2, 133);
  ctx.fillStyle = '#f1d36b';
  ctx.fillRect(-5, -138, 10, 5);
  ctx.fillRect(-2, -140, 5, 10);

  // Snap each strip of cloth to whole pixels to keep the folds seamless.
  const columns = 50;
  const edge = (x: number) => 3 + Math.round(x * 2.5);
  for (let x = 0; x < columns; x++) {
    const left = edge(x);
    const w = edge(x + 1) - left;
    const u = x / (columns - 1);
    const phase = u * 13 - time * 4.2;
    const fold = Math.sin(phase) + 0.6 * Math.sin(phase * 0.37 + 1);
    const top = -130 + Math.round(u * (4 + 6 * fold));

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff9ec';
    ctx.fillRect(left, top, w, 65);
    ctx.fillStyle = '#e63d50';
    for (let y = 0; y < 65; y += 10) ctx.fillRect(left, top + y, w, 5);

    if (x < 20) {
      ctx.fillStyle = '#27408f';
      ctx.fillRect(left, top, w, 35);
      // Nine rows alternate between six and five stars.
      ctx.fillStyle = '#fff';
      if (x % 3 === 2) {
        for (let y = 1; y < 35; y += 8) ctx.fillRect(left, top + y, 2, 2);
      } else if (x % 3 === 0 && x >= 3 && x <= 15) {
        for (let y = 5; y < 35; y += 8) ctx.fillRect(left, top + y, 2, 2);
      }
    }

    ctx.fillStyle = '#151a36';
    ctx.globalAlpha = 0.17 - (0.08 + u * 0.09) * Math.cos(phase);
    ctx.fillRect(left, top, w, 65);
  }
  ctx.restore();
}

function drawScene(ctx: CanvasRenderingContext2D, time: number) {
  ctx.clearRect(0, 0, width, height);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '14px monospace';

  for (let i = 0; i < 42; i++) {
    const x = 485 + (i * 307) % 1100;
    const y = 22 + (i * 107) % 246;
    if (Math.hypot(x - 1284, y - 188) < 108) continue;
    ctx.globalAlpha = 0.08 + 0.8 * Math.pow(Math.sin(time * 0.65 + i * 7), 6);
    ctx.fillText(i % 5 === 0 ? '+' : '.', x, y);
  }

  const flight = ((time + 1.3) % 11) / 2.6;
  if (flight < 1) {
    const x = 1070 - 430 * flight;
    const y = 94 + 198 * flight;
    for (let i = 0; i < 26; i++) {
      ctx.globalAlpha = Math.sin(Math.PI * flight) * (1 - i / 26);
      ctx.fillText(i === 0 ? '+' : '.', x + 6 * i, y - 2.8 * i);
    }
  }

  // Short, staggered runs of type catch the moonlight on the lake.
  ctx.font = '10px monospace';
  for (let i = 0; i < 150; i++) {
    const depth = (i * 37) % 239;
    const phase = i * 3.8 + time * 1.6;
    const x = 1125 + Math.sin(i * 73) * (i % 3 ? 140 : 440) + Math.sin(phase) * 12;
    ctx.globalAlpha = 0.46 * Math.pow(Math.cos(phase / 2), 4);
    ctx.fillText(i % 3 ? '---==---' : '...::::...', x, waterline + depth);
  }
  drawSummitFlag(ctx, time);
}

// The horizon follows the ASCII ridgeline in the illustration's own coordinates.
function Sky() {
  return (
    <svg className="sky" viewBox="0 0 1585 992">
      <defs>
        <clipPath id="skyline">
          <path d="M0 0H1585V337L1560 317 1531 255 1467 363 1427 359 1383 333 1342 354
            1308 355 1250 378 1181 336 1150 349 1127 320 1097 315 1034 255 994 277
            959 286 920 321 878 326 851 346 808 333 771 314 725 337 672 376 642 355
            586 396 555 392 500 414 413 455 0 555Z" />
        </clipPath>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="light-dark(#1e6fd4, #05060f)" />
          <stop offset=".15" stopColor="light-dark(#3d8de4, #151a50)" />
          <stop offset=".26" stopColor="light-dark(#99caf4, #3a2c88)" />
          <stop offset=".39" stopColor="light-dark(#f0dcaa, #5f3a9c)" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="light-dark(#fffae0, #8a91f5)" stopOpacity=".55" />
          <stop offset="1" stopColor="light-dark(#ffffc6, #8a91f5)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <path fill="var(--bg)" fillRule="evenodd" d="M0 0H7V7H0ZM.55 3.5a2.95 2.95 0 1 0 5.9 0a2.95 2.95 0 1 0-5.9 0" />
        </pattern>
        <linearGradient id="aurora" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#40ecce" stopOpacity="0" />
          <stop offset=".65" stopColor="#22d8cc" stopOpacity=".55" />
          <stop offset="1" stopColor="#55f5c2" />
        </linearGradient>
        <path id="cloud" d="M0 44q8-14 30-14 6-22 38-14 20-30 55-5 20-4 32 15 31-5 37 9 24 0 34 9Z" />
      </defs>
      <g clipPath="url(#skyline)">
        <rect width={width} height={height} fill="url(#sky)" />
        <g className="when-day" fill="white">
          <use href="#cloud" transform="translate(410 175) scale(1.45 1.15)" />
          <use href="#cloud" transform="translate(687 244) scale(.78 .64)" opacity=".8" />
          <use href="#cloud" transform="translate(923 126) scale(.51 .48)" />
          <use href="#cloud" transform="translate(1380 184) scale(1.23 1)" />
          <use href="#cloud" transform="translate(1340 270) scale(.58 .56)" opacity=".85" />
        </g>
        <g className="when-night" fill="url(#aurora)">
          <path d="M0 192Q139 192 272 275C538 440 678 47 891 162S1187 0 1585 102V0H0Z" opacity=".65" />
          <path d="M0 204Q173 216 320 288C581 415 711 94 905 195S1274 19 1585 177V0H0Z" opacity=".55" />
          <path d="M890 267C1196 287 1190 93 1585 143V88C1242 8 1172 247 890 267Z" opacity=".48" />
        </g>
        <circle cx="1284" cy="188" r="277" fill="url(#halo)" />
        <circle cx="1284" cy="188" r="95" fill="light-dark(#ffe98e, #393955)" />
        <rect width={width} height={height} fill="url(#dots)" />
      </g>
    </svg>
  );
}

export function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotion() {
      setPlaying(!preference.matches);
    }
    syncMotion();
    preference.addEventListener('change', syncMotion);
    return () => preference.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    if (!playing) {
      // Keep a still flag on the summit for visitors who prefer reduced motion.
      if (elapsed.current === 0) drawSummitFlag(ctx, 0);
      return;
    }

    const style = getComputedStyle(ctx.canvas);
    let previous = performance.now();
    let frame: number;
    const animate = (now: number) => {
      const delta = now - previous;
      if (delta >= 1000 / 24) {
        elapsed.current += Math.min(delta, 100) / 1000;
        ctx.fillStyle = style.color;
        drawScene(ctx, elapsed.current);
        previous = now;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const label = playing ? 'Pause animation' : 'Play animation';
  const Icon = playing ? Pause : Play;
  return (
    <div className="artwork">
      <div className="landscape" aria-hidden="true">
        <div className="scene">
          <Sky />
          <canvas ref={canvas} width={width} height={height} />
        </div>
      </div>
      <button className="playback" aria-label={label} title={label} type="button" onClick={() => setPlaying(!playing)}>
        <Icon size={14} fill="currentColor" aria-hidden="true" />
      </button>
    </div>
  );
}
