import { memo, useRef } from "react";
import { coverPoint, drawCover, drawGlow, loadCachedImage, useChapterLoop } from "./shared";

type Props = { localProgressRef: React.MutableRefObject<number> };

/**
 * Chapter 02 — No. 09 Tsukikage (Interactive Carriage Interior).
 *
 * Independent layers:
 * - Static detailed walnut carriage interior & Sora seated pose (`scene-03-carriage.webp`)
 * - Masked right window portal revealing independently scrolling layered exterior scenery
 *   (moonlit mountain silhouettes, rushing telegraph poles & pine trees, shifting toward
 *   deep Memory Sea blue as scroll progresses!)
 * - Subtle carriage vibration, sweeping moonlight highlights across interior wood/velvet,
 *   flickering brass table lantern & warm cabin dust motes.
 * - Scroll-driven camera push toward Sora and the glowing window.
 */
export const Chapter02Carriage = memo(function Chapter02Carriage({
  localProgressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bg = loadCachedImage("/assets/scenes/scene-03-carriage.webp");

  const dust = useRef(
    Array.from({ length: 22 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.8,
      p: Math.random() * Math.PI * 2,
      s: 0.25 + Math.random() * 0.45,
    })),
  );

  useChapterLoop(canvasRef, localProgressRef, (ctx, vw, vh, t, p, isMobile) => {
    const focalX = isMobile ? 0.44 : 0.48;
    const focalY = 0.45;
    const zoom = 1.0 + p * 0.08;
    const vibY = Math.sin(t * 7.2) * 0.9 + Math.cos(t * 11.4) * 0.4;

    ctx.fillStyle = "#120c14";
    ctx.fillRect(0, 0, vw, vh);

    // 1. Static carriage base with subtle scroll push & rail vibration
    drawCover(ctx, bg, vw, vh, focalX, focalY, zoom, 0, vibY);

    // 2. Masked right window portal with independently scrolling layered night scenery!
    const winTL = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.59, 0.14, 0, vibY);
    const winBR = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.96, 0.72, 0, vibY);
    const wx = winTL.x;
    const wy = winTL.y;
    const ww = winBR.x - winTL.x;
    const wh = winBR.y - winTL.y;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(wx, wy, ww, wh, 18);
    ctx.clip();

    // Gradually deepen outside sky toward Memory Sea cyan-blue as scroll advances
    const skyShift = ctx.createLinearGradient(wx, wy, wx, wy + wh);
    const blueMix = Math.min(1, p * 1.2);
    skyShift.addColorStop(
      0,
      `rgba(${Math.round(14 - blueMix * 8)}, ${Math.round(32 + blueMix * 34)}, ${Math.round(68 + blueMix * 42)}, ${0.18 + blueMix * 0.48})`,
    );
    skyShift.addColorStop(
      1,
      `rgba(${Math.round(10 - blueMix * 4)}, ${Math.round(48 + blueMix * 46)}, ${Math.round(78 + blueMix * 36)}, ${0.22 + blueMix * 0.55})`,
    );
    ctx.fillStyle = skyShift;
    ctx.fillRect(wx, wy, ww, wh);

    // Distant passing mountain silhouette (slow parallax)
    ctx.fillStyle = `rgba(12, 24, 46, ${0.42 + blueMix * 0.18})`;
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh);
    const mtOff = (t * 28 + p * 220) % 240;
    for (let x = -60; x <= ww + 60; x += 24) {
      const h =
        Math.sin((x + mtOff) * 0.018) * 18 +
        Math.cos((x + mtOff) * 0.009) * 26;
      ctx.lineTo(wx + x, wy + wh * 0.68 - h);
    }
    ctx.lineTo(wx + ww, wy + wh);
    ctx.closePath();
    ctx.fill();

    // Mid-ground rushing pine tree silhouettes (fast horizontal train motion!)
    ctx.fillStyle = "rgba(8, 16, 30, 0.58)";
    const treeSpan = ww + 220;
    for (let i = 0; i < 9; i++) {
      const tx = wx + ww - ((t * 165 + p * 900 + i * (treeSpan / 9)) % treeSpan) + 80;
      const th = wh * (0.28 + (i % 3) * 0.09);
      ctx.beginPath();
      ctx.moveTo(tx, wy + wh);
      ctx.lineTo(tx - 16, wy + wh);
      ctx.lineTo(tx - 8, wy + wh - th);
      ctx.lineTo(tx, wy + wh - th * 1.12);
      ctx.lineTo(tx + 8, wy + wh - th);
      ctx.lineTo(tx + 16, wy + wh);
      ctx.closePath();
      ctx.fill();
    }

    // Passing telegraph poles whipping past window
    ctx.strokeStyle = "rgba(8, 14, 26, 0.65)";
    ctx.lineWidth = Math.max(2, 3.5 * winTL.scale);
    const poleSpan = ww + 340;
    for (let i = 0; i < 2; i++) {
      const px = wx + ww - ((t * 320 + p * 1800 + i * (poleSpan / 2)) % poleSpan) + 120;
      ctx.beginPath();
      ctx.moveTo(px, wy);
      ctx.lineTo(px, wy + wh);
      ctx.stroke();
    }

    // Sweeping glass reflection highlight
    ctx.globalCompositeOperation = "screen";
    const refX = wx + ((t * 65 + p * 260) % (ww * 1.6)) - ww * 0.3;
    const rg = ctx.createLinearGradient(refX - 60, wy, refX + 60, wy + wh);
    rg.addColorStop(0, "rgba(210, 232, 255, 0)");
    rg.addColorStop(0.5, "rgba(210, 232, 255, 0.14)");
    rg.addColorStop(1, "rgba(210, 232, 255, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(wx, wy, ww, wh);
    ctx.restore();

    // 3. Moving interior moonlight sweep across wood & velvet
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const sweep = ((t * 0.22 + p * 0.8) % 1.4) - 0.2;
    const sg = ctx.createLinearGradient(sweep * vw - 140, 0, sweep * vw + 140, vh);
    sg.addColorStop(0, "rgba(180, 210, 255, 0)");
    sg.addColorStop(0.5, "rgba(180, 210, 255, 0.06)");
    sg.addColorStop(1, "rgba(180, 210, 255, 0)");
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, vw, vh);

    // 4. Flickering brass table lantern glow
    const lp = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.76, 0.77, 0, vibY);
    const flicker = 0.84 + 0.12 * Math.sin(t * 6.1) + 0.06 * Math.sin(t * 13.7);
    drawGlow(ctx, lp.x, lp.y, 130 * lp.scale * flicker, "rgba(255, 206, 118, 0.42)");

    // Ceiling globe warm flicker
    const cp = coverPoint(bg, vw, vh, focalX, focalY, zoom, 0.12, 0.09, 0, vibY);
    drawGlow(ctx, cp.x, cp.y, 110 * cp.scale, "rgba(255, 218, 146, 0.24)");

    // 5. Warm floating cabin dust motes
    for (const d of dust.current) {
      const mx = (d.x + Math.sin(t * d.s + d.p) * 0.02) * vw;
      const my = ((d.y - t * 0.012 * d.s) % 1 + 1) % 1 * vh;
      const a = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.8 + d.p))) * 0.48;
      ctx.fillStyle = `rgba(255, 216, 148, ${a})`;
      ctx.beginPath();
      ctx.arc(mx, my, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  return <canvas ref={canvasRef} className="chapter-canvas" aria-hidden="true" />;
});
