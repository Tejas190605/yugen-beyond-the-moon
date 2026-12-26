/**
 * Shared lightweight Canvas2D rendering & animation primitives used by all
 * dedicated interactive chapter modules (Chapters 02-07).
 *
 * Keeps textures cached globally so scene transitions never flicker or
 * re-decode images during scrolling.
 */

const imageCache = new Map<string, HTMLImageElement>();

export function loadCachedImage(src: string): HTMLImageElement {
  const existing = imageCache.get(src);
  if (existing) return existing;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  imageCache.set(src, img);
  return img;
}

export function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  vw: number,
  vh: number,
  focalX = 0.5,
  focalY = 0.5,
  zoom = 1,
  offsetX = 0,
  offsetY = 0,
) {
  if (!img.complete || !img.naturalWidth) return;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(vw / iw, vh / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (vw - dw) * focalX + offsetX;
  const dy = (vh - dh) * focalY + offsetY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

/** Converts a normalized point (0..1, 0..1) inside a cover-drawn image to viewport px. */
export function coverPoint(
  img: HTMLImageElement,
  vw: number,
  vh: number,
  focalX: number,
  focalY: number,
  zoom: number,
  nx: number,
  ny: number,
  offsetX = 0,
  offsetY = 0,
): { x: number; y: number; scale: number } {
  const iw = img.naturalWidth || 1600;
  const ih = img.naturalHeight || 900;
  const scale = Math.max(vw / iw, vh / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (vw - dw) * focalX + offsetX;
  const dy = (vh - dh) * focalY + offsetY;
  return { x: dx + dw * nx, y: dy + dh * ny, scale };
}

export function drawGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  innerColor: string,
  outerColor = "rgba(255, 210, 130, 0)",
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMistBand(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, w * 0.5);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(200, 220, 245, 0)");
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, h / Math.max(1, w));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawTrainUnit(
  ctx: CanvasRenderingContext2D,
  loco: HTMLImageElement,
  coach: HTMLImageElement,
  x: number,
  y: number,
  scale: number,
  angle: number,
  alpha = 1,
  headlampAlpha = 0.75,
  bob = 0,
  flipX = false,
) {
  if (!loco.complete || !loco.naturalWidth) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y + bob);
  ctx.rotate(angle);
  if (flipX) ctx.scale(-1, 1);

  const lw = loco.naturalWidth * scale;
  const lh = loco.naturalHeight * scale;

  // Ground contact shadow
  ctx.fillStyle = "rgba(5, 9, 20, 0.45)";
  ctx.beginPath();
  ctx.ellipse(lw * 0.25, 2, lw * 0.85, Math.max(3, lh * 0.08), 0, 0, Math.PI * 2);
  ctx.fill();

  // Articulated passenger carriage coupled behind tender
  if (coach.complete && coach.naturalWidth) {
    const cw = coach.naturalWidth * scale * 0.96;
    const ch = coach.naturalHeight * scale * 0.96;
    ctx.drawImage(coach, lw * 0.46, -ch * 0.92, cw, ch);
  }

  // Locomotive
  ctx.drawImage(loco, -lw * 0.5, -lh * 0.9, lw, lh);

  // Warm crescent headlamp + forward volumetric beam
  const lampX = -lw * 0.34;
  const lampY = -lh * 0.45;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  drawGlow(
    ctx,
    lampX,
    lampY,
    Math.max(16, lw * 0.32),
    `rgba(255, 226, 152, ${headlampAlpha * 0.8})`,
  );
  const beam = ctx.createLinearGradient(lampX, lampY, lampX - lw * 1.1, lampY + lh * 0.14);
  beam.addColorStop(0, `rgba(255, 232, 168, ${headlampAlpha * 0.38})`);
  beam.addColorStop(1, "rgba(255, 232, 168, 0)");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(lampX, lampY - lh * 0.08);
  ctx.lineTo(lampX - lw * 1.1, lampY - lh * 0.35);
  ctx.lineTo(lampX - lw * 1.1, lampY + lh * 0.42);
  ctx.lineTo(lampX, lampY + lh * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

export function drawSteamPlume(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number,
  scale: number,
  alpha = 0.28,
  windX = 1,
) {
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const phase = ((t * 0.45 + i / 8) % 1);
    const px = x + windX * phase * 110 * scale + Math.sin(t * 1.4 + i) * 6;
    const py = y - phase * 68 * scale;
    const r = (12 + phase * 38) * scale;
    const a = Math.sin(phase * Math.PI) * alpha;
    drawGlow(ctx, px, py, r, `rgba(232, 240, 255, ${a})`);
  }
  ctx.restore();
}

export function useChapterCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  render: (ctx: CanvasRenderingContext2D, vw: number, vh: number, t: number, p: number) => void,
  localProgressRef: React.MutableRefObject<number>,
) {
  const renderRef = useRef(render);
  renderRef.current = render;

  // Dynamic import avoids circular React import? No, caller passes hook inside React component.
  void canvasRef;
  void localProgressRef;
  void renderRef;
}

// Re-export tiny helper hook properly
import { useEffect, useRef } from "react";

export function useChapterLoop(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  localProgressRef: React.MutableRefObject<number>,
  draw: (ctx: CanvasRenderingContext2D, vw: number, vh: number, t: number, progress: number, isMobile: boolean) => void,
) {
  const drawRef = useRef(draw);
  drawRef.current = draw;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let disposed = false;
    let rafId = 0;
    let smoothP = localProgressRef.current;
    const t0 = performance.now();

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const frame = (now: number) => {
      if (disposed) return;
      const target = Math.max(0, Math.min(1, localProgressRef.current));
      smoothP += (target - smoothP) * 0.14;
      const t = reducedMotion ? 0 : (now - t0) / 1000;
      drawRef.current(ctx, vw, vh, t, smoothP, vw <= 768);
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef, localProgressRef]);
}
