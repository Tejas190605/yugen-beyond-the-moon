import { memo, useRef } from "react";
import {
  coverPoint,
  drawCover,
  drawGlow,
  drawTrainUnit,
  loadCachedImage,
  useChapterLoop,
} from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 03 — The Memory Sea (Interactive Submerged Viaduct).
 *
 * Independent layers:
 * - Static underwater viaduct & glowing stone lanterns (`scene-04a-underwater.webp`)
 * - Independently moving articulated Tsukikage train crossing along the viaduct!
 * - Independently pulsing translucent jellyfish with trailing tentacles
 * - Schools of swimming fish gliding across depths
 * - Multi-depth rising bubbles & sweeping underwater caustic light rays
 * - Scroll-driven camera descent + warm transition toward Bridge of Returns.
 */
export const Chapter03MemorySea = memo(function Chapter03MemorySea({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-04a-underwater.webp");
  const loco = loadCachedImage("/assets/layers/scene-01/locomotive.png");
  const coach = loadCachedImage("/assets/layers/scene-01/carriage.png");

  const bubbles = useRef(
    Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 4.2,
      s: 0.03 + Math.random() * 0.06,
      p: Math.random() * Math.PI * 2,
    })),
  );
  const fish = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      x: Math.random(),
      y: 0.42 + (i % 5) * 0.085,
      s: 0.028 + (i % 3) * 0.014,
      size: 6 + (i % 4) * 3,
      p: Math.random() * Math.PI * 2,
    })),
  );
  const jellies = useRef([
    { x: 0.16, y: 0.28, r: 22, p: 0.2 },
    { x: 0.72, y: 0.24, r: 30, p: 2.1 },
    { x: 0.86, y: 0.56, r: 18, p: 4.0 },
  ]);

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.46 : 0.5;
    const focalY = 0.48 + p * 0.04;
    const zoom = 1.0 + p * 0.07;

    ctx.fillStyle = "#062534";
    ctx.fillRect(0, 0, vw, vh);
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom);

    // 1. Dynamic sweeping cyan caustic light rays from the surface above
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 4; i++) {
      const rx = (0.14 + i * 0.24 + Math.sin(t * 0.35 + i * 1.4) * 0.04) * vw;
      const rg = ctx.createLinearGradient(rx, 0, rx + vw * 0.14, vh * 0.9);
      rg.addColorStop(0, "rgba(128, 232, 255, 0.14)");
      rg.addColorStop(1, "rgba(128, 232, 255, 0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(rx - 36, 0);
      ctx.lineTo(rx + 68, 0);
      ctx.lineTo(rx + vw * 0.2, vh);
      ctx.lineTo(rx + vw * 0.02, vh);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Independently moving Tsukikage train aligned cleanly along the submerged stone viaduct!
    // Viaduct deck line runs from lower-left (0.08, 0.72) up-right toward (0.72, 0.39)
    const tx = 0.76 - p * 0.58;
    const ty = 0.405 + p * 0.29;
    const tp = coverPoint(bg, vw, vh, focalX, focalY, zoom, tx, ty);
    const tScale = (0.12 + p * 0.16) * tp.scale;
    const bob = Math.sin(t * 2.2) * 1.1;
    drawTrainUnit(ctx, loco, coach, tp.x, tp.y, tScale, -0.26, 0.88, 0.9, bob);

    // 3. Swimming fish schools gliding independently past the viaduct
    for (const f of fish.current) {
      const fx = ((f.x + t * f.s) % 1.2 - 0.1) * vw;
      const fy = (f.y + Math.sin(t * 1.6 + f.p) * 0.015) * vh;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.fillStyle = "rgba(176, 232, 255, 0.48)";
      ctx.beginPath();
      ctx.ellipse(0, 0, f.size, f.size * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      // tail flick
      const tail = Math.sin(t * 8 + f.p) * (f.size * 0.32);
      ctx.beginPath();
      ctx.moveTo(-f.size * 0.85, 0);
      ctx.lineTo(-f.size * 1.45, -f.size * 0.4 + tail * 0.35);
      ctx.lineTo(-f.size * 1.45, f.size * 0.4 + tail * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 4. Translucent pulsing jellyfish
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const j of jellies.current) {
      const pulse = 1 + Math.sin(t * 1.8 + j.p) * 0.12;
      const jx = (j.x + Math.sin(t * 0.4 + j.p) * 0.025) * vw;
      const jy = (j.y + Math.cos(t * 0.55 + j.p) * 0.03) * vh;
      drawGlow(ctx, jx, jy, j.r * 2.4 * pulse, "rgba(120, 234, 255, 0.34)");
      // Soft bell
      ctx.strokeStyle = "rgba(210, 248, 255, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(jx, jy, j.r * pulse, Math.PI, 0);
      ctx.stroke();
      // Drifting tentacles
      ctx.strokeStyle = "rgba(180, 238, 255, 0.36)";
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath();
        ctx.moveTo(jx + k * j.r * 0.3, jy);
        ctx.quadraticCurveTo(
          jx + k * j.r * 0.3 + Math.sin(t * 2 + k + j.p) * 9,
          jy + j.r * 1.1,
          jx + k * j.r * 0.38 + Math.cos(t * 1.6 + k) * 12,
          jy + j.r * 2.1,
        );
        ctx.stroke();
      }
    }
    ctx.restore();

    // 5. Rising multi-depth bubbles
    for (const b of bubbles.current) {
      const bx = (b.x + Math.sin(t * 1.1 + b.p) * 0.015) * vw;
      const by = (((b.y - t * b.s) % 1) + 1) % 1 * vh;
      ctx.strokeStyle = "rgba(196, 244, 255, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 6. Warm amber transition wash toward Chapter 04 lantern dusk
    if (p > 0.72) {
      const warm = (p - 0.72) / 0.28;
      ctx.fillStyle = `rgba(244, 178, 128, ${warm * 0.16})`;
      ctx.fillRect(0, 0, vw, vh);
    }
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
