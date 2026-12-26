import { memo, useRef } from "react";
import { coverPoint, drawCover, drawGlow, loadCachedImage, useChapterLoop } from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 04 — The Bridge of Returns (Interactive Lantern Release).
 *
 * Independent layers:
 * - Static detailed vermilion bridge & sakura dusk courtyard (`scene-04b-sakura.webp`)
 * - Actual scroll-driven brass lantern RELEASE animation: the glowing lantern rises
 *   away from Sora's hand and drifts skyward toward the crescent moon as you scroll!
 * - Animated horizontal water ripple reflections beneath the bridge
 * - Drifting cherry blossom petals & floating river lanterns
 * - Scroll-driven upward camera tilt following the drifting lantern toward the clouds.
 */
export const Chapter04Bridge = memo(function Chapter04Bridge({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-04b-sakura.webp");

  const petals = useRef(
    Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2.5 + Math.random() * 3.8,
      vx: -0.025 - Math.random() * 0.03,
      vy: 0.035 + Math.random() * 0.04,
      p: Math.random() * Math.PI * 2,
    })),
  );

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.58 : 0.52;
    const focalY = 0.5 - p * 0.09; // gentle upward tilt following the released lantern!
    const zoom = 1.0 + p * 0.06;

    ctx.fillStyle = "#22132e";
    ctx.fillRect(0, 0, vw, vh);
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom);

    // 1. Animated water ripple reflections below the vermilion bridge
    const waterTop = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.3, 0.78).y;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      const ry = waterTop + i * ((vh - waterTop) / 6);
      const rx = (0.36 + (i % 3) * 0.14 + Math.sin(t * 1.4 + i) * 0.025) * vw;
      const rw = 42 + Math.sin(t * 2.1 + i * 1.7) * 14;
      ctx.fillStyle = `rgba(255, 206, 128, ${0.18 - i * 0.02})`;
      ctx.beginPath();
      ctx.ellipse(rx, ry, rw, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Scroll-driven BRASS LANTERN RELEASE from Sora's hand (~0.60, 0.54) upward to the sky!
    const release = Math.max(0, (p - 0.1) / 0.9);
    const eased = release * release * (3 - 2 * release);
    const startPt = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.605, 0.535);
    const lx = startPt.x + eased * vw * 0.09 + Math.sin(t * 1.6) * 8 * (0.3 + eased);
    const ly = startPt.y - eased * vh * 0.44 + Math.cos(t * 1.2) * 5;
    const lScale = (1 - eased * 0.35) * startPt.scale;

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    drawGlow(ctx, lx, ly, 68 * lScale, "rgba(255, 212, 120, 0.72)");
    ctx.restore();

    // Crisp illustrated miniature floating lantern silhouette
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.fillStyle = "#ffe6a8";
    ctx.strokeStyle = "#8a5a24";
    ctx.lineWidth = 1.6;
    const w = 13 * lScale;
    const h = 19 * lScale;
    ctx.beginPath();
    ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#4d3118";
    ctx.fillRect(-w * 0.6, -h * 0.56, w * 1.2, 3 * lScale);
    ctx.fillRect(-w * 0.6, h * 0.46, w * 1.2, 3 * lScale);
    ctx.restore();

    // Soft ember trail left behind the ascending lantern
    if (release > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 1; i <= 5; i++) {
        const tr = Math.max(0, eased - i * 0.06);
        const tx = startPt.x + tr * vw * 0.09 + Math.sin(t * 1.6 + i) * 6;
        const ty = startPt.y - tr * vh * 0.44;
        drawGlow(ctx, tx, ty, 12 - i * 1.4, `rgba(255, 214, 134, ${0.42 - i * 0.06})`);
      }
      ctx.restore();
    }

    // 3. Drifting cherry blossom petals
    for (const pt of petals.current) {
      const px = (((pt.x + t * pt.vx) % 1) + 1) % 1 * vw;
      const py = (((pt.y + t * pt.vy) % 1) + 1) % 1 * vh;
      ctx.save();
      ctx.translate(px + Math.sin(t * 1.2 + pt.p) * 14, py);
      ctx.rotate(t * 1.3 + pt.p);
      ctx.fillStyle = "rgba(255, 212, 228, 0.82)";
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.r * 1.9, pt.r * 0.9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
