import { memo, useRef } from "react";
import {
  coverPoint,
  drawCover,
  drawGlow,
  drawMistBand,
  drawSteamPlume,
  drawTrainUnit,
  loadCachedImage,
  useChapterLoop,
} from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 07 — First Light (Interactive Sunrise Return & Conclusion).
 *
 * Independent layers:
 * - Static early-morning Japanese valley & Sora standing ready (`scene-08-sunrise.webp`)
 * - Scroll-driven night-to-golden-sunrise lighting progression (cool indigo dusk lifts
 *   smoothly into warm golden-hour sun rays!)
 * - Independently departing Tsukikage train receding along the valley ridge
 * - Lantern glow slowly fading/extinguishing at dawn as the journey concludes
 * - Distant flying bird flock, drifting morning valley mist & golden sunrise dust motes.
 */
export const Chapter07FirstLight = memo(function Chapter07FirstLight({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-08-sunrise.webp");
  const loco = loadCachedImage("/assets/layers/scene-01/locomotive.png");
  const coach = loadCachedImage("/assets/layers/scene-01/carriage.png");

  const birds = useRef(
    Array.from({ length: 6 }, (_, i) => ({
      x: 0.1 + i * 0.14,
      y: 0.16 + (i % 3) * 0.055,
      speed: 0.022 + (i % 2) * 0.008,
      span: 5.5 + (i % 3) * 2.2,
      p: Math.random() * Math.PI * 2,
    })),
  );

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.34 : 0.42;
    const focalY = 0.46;
    const zoom = 1.0 + p * 0.04;

    ctx.fillStyle = "#2b2226";
    ctx.fillRect(0, 0, vw, vh);
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom);

    // 1. Scroll-driven night-to-dawn lighting progression
    if (p < 0.72) {
      const cool = 1 - p / 0.72;
      ctx.fillStyle = `rgba(18, 28, 62, ${cool * 0.34})`;
      ctx.fillRect(0, 0, vw, vh);
    }
    const sun = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.67, 0.4);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    drawGlow(
      ctx,
      sun.x,
      sun.y,
      360 * sun.scale,
      `rgba(255, 218, 152, ${0.14 + p * 0.32})`,
    );
    ctx.restore();

    // 2. Independently departing Tsukikage train receding gently toward the sunrise ridge
    const tx = 0.58 + p * 0.16;
    const ty = 0.71 - p * 0.14;
    const tp = coverPoint(bg, vw, vh, focalX, focalY, zoom, tx, ty);
    const tScale = Math.max(0.06, (0.14 - p * 0.075) * tp.scale);
    drawSteamPlume(ctx, tp.x, tp.y - 70 * tScale, t, tScale * 3.8, 0.28, 1);
    drawTrainUnit(ctx, loco, coach, tp.x, tp.y, tScale, -0.14, 0.9, 0.35 * (1 - p), 0, true);

    // 3. Sora's lantern glow smoothly dims toward dawn as the journey concludes
    const lantern = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.34, 0.72);
    const lAlpha = Math.max(0, 0.52 * (1 - p * 1.15));
    if (lAlpha > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      drawGlow(ctx, lantern.x, lantern.y, 58 * lantern.scale, `rgba(255, 206, 118, ${lAlpha})`);
      ctx.restore();
    }

    // 4. Drifting morning valley mist
    for (let i = 0; i < 3; i++) {
      const mx = (((i * 0.44 + t * 0.01) % 1.4) - 0.2) * vw;
      drawMistBand(ctx, mx, vh * (0.64 + i * 0.08), vw * 0.48, vh * 0.14, "rgba(255, 238, 206, 0.18)");
    }

    // 5. Distant flying bird flock across the golden sky
    ctx.strokeStyle = "rgba(86, 62, 46, 0.58)";
    ctx.lineWidth = 1.25;
    for (const b of birds.current) {
      const bx = (((b.x + t * b.speed) % 1.2) - 0.1) * vw;
      const by = (b.y + Math.sin(t * 1.1 + b.p) * 0.012) * vh;
      const flap = Math.sin(t * 7.2 + b.p) * (b.span * 0.52);
      ctx.beginPath();
      ctx.moveTo(bx - b.span, by + flap);
      ctx.quadraticCurveTo(bx - b.span * 0.45, by - 2.4, bx, by);
      ctx.quadraticCurveTo(bx + b.span * 0.45, by - 2.4, bx + b.span, by + flap);
      ctx.stroke();
    }
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
