import { memo, useRef } from "react";
import { coverPoint, drawCover, drawGlow, loadCachedImage, useChapterLoop } from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 06 — Beyond the Moon (Interactive Celestial Observatory Climax).
 *
 * Independent layers:
 * - Static giant moon & brass armillary observatory (`scene-05-observatory.webp`)
 * - Slowly rotating luminous brass ring highlights around the observatory
 * - Scroll-driven release of warm golden memory lights from Sora's lantern into the cosmos
 * - Restrained twinkling starfield & controlled moon halo bloom
 * - Slow emotional camera push toward Sora and the moonlit destination.
 */
export const Chapter06Observatory = memo(function Chapter06Observatory({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-05-observatory.webp");

  const memories = useRef(
    Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      spread: 0.08 + Math.random() * 0.28,
      lift: 0.14 + Math.random() * 0.36,
      p: Math.random() * Math.PI * 2,
      r: 1.8 + Math.random() * 2.4,
    })),
  );

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.36 : 0.48;
    const focalY = 0.45;
    const zoom = 1.0 + p * 0.075;

    ctx.fillStyle = "#0c0e24";
    ctx.fillRect(0, 0, vw, vh);
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom);

    // 1. Controlled soft bloom pulsing gently around the giant moon
    const moon = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.59, 0.32);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const pulse = 0.9 + 0.1 * Math.sin(t * 1.1);
    drawGlow(ctx, moon.x, moon.y, 260 * moon.scale * pulse, "rgba(240, 240, 255, 0.22)");

    // 2. Rotating celestial brass arc glint over the armillary sphere
    ctx.save();
    ctx.translate(moon.x, moon.y + 40 * moon.scale);
    ctx.rotate(t * 0.14 + p * 1.1);
    ctx.strokeStyle = "rgba(255, 224, 152, 0.28)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 128 * moon.scale, 38 * moon.scale, 0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 3. Ascending golden memory lights transforming & dispersing from Sora's lantern on scroll
    const lantern = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.26, 0.72);
    const lGlow = 1 - p * 0.45; // softens as she lets go
    drawGlow(ctx, lantern.x, lantern.y, 75 * lantern.scale, `rgba(255, 212, 128, ${0.52 * lGlow})`);

    for (const m of memories.current) {
      const drift = Math.max(0, p * 0.85 + Math.sin(t * 0.45 + m.p) * 0.12);
      const mx = lantern.x + (moon.x - lantern.x) * drift * 0.75 + Math.cos(m.angle + t * 0.22) * m.spread * vw * drift;
      const my = lantern.y - m.lift * vh * drift + Math.sin(t * 0.9 + m.p) * 10;
      const a = Math.sin(Math.min(1, drift) * Math.PI) * 0.78;
      if (a > 0.02) {
        drawGlow(ctx, mx, my, m.r * 5, `rgba(255, 222, 146, ${a * 0.65})`);
      }
    }

    // 4. Subtle twinkling starfield
    for (let i = 0; i < 20; i++) {
      const sx = ((i * 73.1) % 100) / 100 * vw;
      const sy = ((i * 23.9) % 45) / 100 * vh;
      const tw = 0.3 + 0.7 * Math.sin(t * 2.0 + i * 1.3);
      ctx.fillStyle = `rgba(244, 241, 255, ${tw * 0.62})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
