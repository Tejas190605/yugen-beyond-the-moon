import { memo, useRef } from "react";
import {
  coverPoint,
  drawCover,
  drawMistBand,
  drawSteamPlume,
  drawTrainUnit,
  loadCachedImage,
  useChapterLoop,
} from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 05 — Above the Clouds (Interactive Sky Viaduct).
 *
 * Independent layers:
 * - Static floating islands, waterfalls & stone viaduct (`scene-04c-islands.webp`)
 * - Independently moving articulated Tsukikage train aligned cleanly along the viaduct
 *   with continuous trailing steam plume!
 * - Multiple drifting cloud layers at distinct depths (foreground clouds periodically sweep)
 * - Dramatic scroll-driven upward & outward camera travel revealing the sky scale.
 */
export const Chapter05Clouds = memo(function Chapter05Clouds({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-04c-islands.webp");
  const loco = loadCachedImage("/assets/layers/scene-01/locomotive.png");
  const coach = loadCachedImage("/assets/layers/scene-01/carriage.png");

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.5 : 0.52;
    const focalY = 0.52 - p * 0.06;
    const zoom = 1.08 - p * 0.07; // expansive pull-out revealing the floating islands!

    ctx.fillStyle = "#2b3b75";
    ctx.fillRect(0, 0, vw, vh);
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom);

    // 1. Distant drifting cloud band
    for (let i = 0; i < 4; i++) {
      const cx = (((i * 0.34 + t * 0.012) % 1.4) - 0.2) * vw;
      drawMistBand(ctx, cx, vh * (0.24 + (i % 2) * 0.16), vw * 0.42, vh * 0.18, "rgba(255, 248, 236, 0.22)");
    }

    // 2. Independently moving Tsukikage train gliding across the elevated viaduct!
    const tx = 0.72 - p * 0.42;
    const ty = 0.46 + p * 0.14;
    const tp = coverPoint(bg, vw, vh, focalX, focalY, zoom, tx, ty);
    const tScale = (0.13 + p * 0.09) * tp.scale;
    const bob = Math.sin(t * 3.6) * 0.6;
    drawSteamPlume(ctx, tp.x - 10 * tScale, tp.y - 95 * tScale, t, tScale * 4.2, 0.3, 1);
    drawTrainUnit(ctx, loco, coach, tp.x, tp.y, tScale, -0.22, 0.94, 0.78, bob);

    // 3. Foreground drifting sunlit cloud wisps sweeping past camera
    for (let i = 0; i < 3; i++) {
      const cx = (((i * 0.48 - t * 0.025 + 10) % 1.5) - 0.25) * vw;
      drawMistBand(ctx, cx, vh * (0.78 + (i % 2) * 0.12), vw * 0.56, vh * 0.24, "rgba(255, 246, 232, 0.28)");
    }

    // 4. Subtle upper starfield twinkle emerging near end of climb
    if (p > 0.35) {
      const sa = Math.min(1, (p - 0.35) / 0.65);
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 97.3) % 100) / 100 * vw;
        const sy = ((i * 31.7) % 32) / 100 * vh;
        const tw = 0.35 + 0.65 * Math.sin(t * 2.2 + i);
        ctx.fillStyle = `rgba(255, 250, 240, ${sa * tw * 0.65})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
