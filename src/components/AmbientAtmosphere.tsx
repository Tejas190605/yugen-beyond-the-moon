import { memo, useEffect, useRef } from "react";

type AmbientAtmosphereProps = {
  /** Normalized scroll progress [0..1] through #film-journey. */
  progressRef: React.MutableRefObject<number>;
  /** Chapter ranges matching filmSequences. */
  ranges: readonly { start: number; end: number; span: number }[];
  /** Fade-out factor as user enters Screening Room / Credits [0..1]. */
  backdropDimRef: React.MutableRefObject<number>;
};

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  alpha: number;
};

type Bird = {
  x: number;
  y: number;
  speed: number;
  span: number;
  flapPhase: number;
};

/**
 * Single persistent, lightweight Canvas2D ambient atmosphere layer running
 * continuously at idle (even when scrolling stops) across Chapters 02–07.
 * Restrained, chapter-specific environmental motion layered subtly over the
 * full-native 1280x720 @ 24fps animated scenes:
 *   - Ch 02 (Carriage): passing moonlight streaks & warm dust motes
 *   - Ch 03 (Memory Sea): multi-depth rising bubbles & soft caustic light rays
 *   - Ch 04 (Bridge of Returns): drifting sakura petals & warm lantern bokeh
 *   - Ch 05 (Above the Clouds): drifting sunlit cloud wisps & mist
 *   - Ch 06 (Beyond the Moon): twinkling stars & gentle ascending memory lights
 *   - Ch 07 (First Light): golden dawn dust, drifting mist & distant birds
 */
export const AmbientAtmosphere = memo(function AmbientAtmosphere({
  progressRef,
  ranges,
  backdropDimRef,
}: AmbientAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const isMobile = window.innerWidth <= 768;
    const motes: Mote[] = Array.from({ length: isMobile ? 18 : 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.0 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: 0.00018 + Math.random() * 0.00034,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.42,
    }));

    const birds: Bird[] = Array.from({ length: 5 }, (_, i) => ({
      x: 0.1 + i * 0.18,
      y: 0.18 + (i % 3) * 0.055,
      speed: 0.00018 + (i % 2) * 0.00008,
      span: 5 + (i % 3) * 2.2,
      flapPhase: Math.random() * Math.PI * 2,
    }));

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let disposed = false;
    let rafId = 0;

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t: number) => {
      if (disposed) return;
      ctx.clearRect(0, 0, vw, vh);

      const dim = Math.max(0, Math.min(1, backdropDimRef.current));
      const masterAlpha = 1 - dim;

      const p = Math.max(0, Math.min(1, progressRef.current));
      let chapter = ranges.length - 1;
      for (let i = 0; i < ranges.length; i++) {
        if (p <= ranges[i].end) {
          chapter = i;
          break;
        }
      }

      // Chapter 01 has its own dedicated PixiJS WebGL atmosphere
      if (chapter === 0 || masterAlpha <= 0.02) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.save();
      ctx.globalAlpha = masterAlpha;

      // Ch 02 (index 1): Carriage — subtle passing window light & warm dust motes
      if (chapter === 1) {
        const streakX = ((t * 0.00045) % 1.4) - 0.2;
        const grad = ctx.createLinearGradient(
          (streakX - 0.12) * vw, 0,
          (streakX + 0.12) * vw, vh * 0.6,
        );
        grad.addColorStop(0, "rgba(210, 226, 255, 0)");
        grad.addColorStop(0.5, "rgba(210, 226, 255, 0.055)");
        grad.addColorStop(1, "rgba(210, 226, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, vw, vh);

        for (const m of motes) {
          m.y -= m.vy * 0.35;
          m.x += Math.sin(t * 0.0006 + m.phase) * 0.0001;
          if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
          const pulse = 0.5 + 0.5 * Math.sin(t * 0.0016 + m.phase);
          ctx.fillStyle = `rgba(255, 212, 146, ${m.alpha * pulse * 0.52})`;
          ctx.beginPath();
          ctx.arc(m.x * vw, m.y * vh, m.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ch 03 (index 2): Memory Sea — angled light rays & multi-depth rising bubbles
      else if (chapter === 2) {
        ctx.save();
        for (let i = 0; i < 3; i++) {
          const rx = (0.18 + i * 0.28 + Math.sin(t * 0.0003 + i) * 0.04) * vw;
          const rg = ctx.createLinearGradient(rx, 0, rx + vw * 0.12, vh);
          rg.addColorStop(0, "rgba(150, 232, 255, 0.09)");
          rg.addColorStop(1, "rgba(150, 232, 255, 0)");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(rx - 40, 0);
          ctx.lineTo(rx + 60, 0);
          ctx.lineTo(rx + vw * 0.18, vh);
          ctx.lineTo(rx + vw * 0.02, vh);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        for (const m of motes) {
          m.y -= m.vy * 1.15;
          m.x += Math.sin(t * 0.001 + m.phase) * 0.00022;
          if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
          ctx.strokeStyle = `rgba(186, 240, 255, ${m.alpha * 0.58})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(m.x * vw, m.y * vh, m.r * 1.45, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Ch 04 (index 3): Bridge of Returns — drifting sakura petals & warm lantern embers
      else if (chapter === 3) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          if (i % 4 === 0) {
            // Subtle warm lantern bokeh floating upward
            m.y -= m.vy * 0.55;
            if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
            const pulse = 0.5 + 0.5 * Math.sin(t * 0.0018 + m.phase);
            ctx.fillStyle = `rgba(255, 206, 128, ${m.alpha * pulse * 0.55})`;
            ctx.beginPath();
            ctx.arc(m.x * vw, m.y * vh, m.r * 1.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Drifting cherry blossom petals
            m.y += m.vy * 1.25;
            m.x -= 0.00032;
            if (m.y > 1.05 || m.x < -0.05) { m.y = -0.05; m.x = 0.1 + Math.random() * 1.0; }
            const px = m.x * vw + Math.sin(t * 0.001 + m.phase) * 14;
            ctx.save();
            ctx.translate(px, m.y * vh);
            ctx.rotate(t * 0.0012 + m.phase);
            ctx.fillStyle = `rgba(255, 212, 228, ${m.alpha * 0.72})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, m.r * 2.2, m.r * 1.0, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Ch 05 (index 4): Above the Clouds — drifting sunlit mist wisps & sparkles
      else if (chapter === 4) {
        for (const m of motes) {
          m.x += 0.00022;
          m.y -= m.vy * 0.25;
          if (m.x > 1.05) { m.x = -0.05; m.y = Math.random(); }
          if (m.y < -0.05) m.y = 1.05;
          ctx.fillStyle = `rgba(255, 246, 226, ${m.alpha * 0.36})`;
          ctx.beginPath();
          ctx.arc(m.x * vw, m.y * vh, m.r * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ch 06 (index 5): Beyond the Moon — restrained twinkling stars & ascending memory lights
      else if (chapter === 5) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const twinkle = 0.4 + 0.6 * Math.sin(t * 0.002 + m.phase);
          if (i % 3 === 0) {
            m.y -= m.vy * 0.45;
            if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
            ctx.fillStyle = `rgba(255, 224, 152, ${m.alpha * twinkle * 0.62})`;
            ctx.beginPath();
            ctx.arc(m.x * vw, m.y * vh, m.r * 1.1, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(244, 241, 255, ${m.alpha * twinkle * 0.5})`;
            ctx.beginPath();
            ctx.arc(m.x * vw, m.y * vh, m.r * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Ch 07 (index 6): First Light — golden dawn dust & distant flying birds
      else if (chapter === 6) {
        for (const m of motes) {
          m.y -= m.vy * 0.38;
          m.x += Math.sin(t * 0.0005 + m.phase) * 0.00014;
          if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
          const pulse = 0.5 + 0.5 * Math.sin(t * 0.0014 + m.phase);
          ctx.fillStyle = `rgba(255, 232, 184, ${m.alpha * pulse * 0.5})`;
          ctx.beginPath();
          ctx.arc(m.x * vw, m.y * vh, m.r * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = "rgba(86, 62, 46, 0.55)";
        ctx.lineWidth = 1.2;
        for (const b of birds) {
          b.x += b.speed;
          if (b.x > 1.08) b.x = -0.08;
          const bx = b.x * vw;
          const by = (b.y + Math.sin(t * 0.0011 + b.flapPhase) * 0.012) * vh;
          const flap = Math.sin(t * 0.0075 + b.flapPhase) * (b.span * 0.55);
          ctx.beginPath();
          ctx.moveTo(bx - b.span, by + flap);
          ctx.quadraticCurveTo(bx - b.span * 0.45, by - 2.5, bx, by);
          ctx.quadraticCurveTo(bx + b.span * 0.45, by - 2.5, bx + b.span, by + flap);
          ctx.stroke();
        }
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [progressRef, ranges, backdropDimRef]);

  return (
    <canvas
      ref={canvasRef}
      className="ambient-atmosphere-canvas"
      aria-hidden="true"
    />
  );
});
