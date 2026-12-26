import { useEffect, useRef } from "react";
import {
  filmSequences,
  getFrameUrl,
  sequenceRanges,
  type ParticleKind,
} from "../config/filmSequences";

type FilmCanvasProps = {
  /** Normalized scroll progress through the film journey [0..1]. */
  progressRef: React.MutableRefObject<number>;
  /** Fade-out factor as user scrolls into Screening Room / Credits [0..1]. */
  backdropDimRef: React.MutableRefObject<number>;
  /** Callback invoked when first sequence is ready to display. */
  onInitialLoadProgress?: (ratio: number, ready: boolean) => void;
  /** Callback invoked whenever the active chapter index changes. */
  onActiveChapter?: (index: number) => void;
};

type LoadedSequence = {
  frames: (HTMLImageElement | null)[];
  loadedCount: number;
  total: number;
  started: boolean;
  poster: HTMLImageElement | null;
};

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  alpha: number;
};

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.00018,
    vy: (Math.random() - 0.5) * 0.00022,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.16 + Math.random() * 0.45,
  }));
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  vw: number,
  vh: number,
  focalX: number,
  focalY: number,
  zoom = 1,
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;

  const scale = Math.max(vw / iw, vh / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (vw - dw) * focalX;
  const dy = (vh - dh) * focalY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function findNearestLoaded(
  seq: LoadedSequence,
  index: number,
): HTMLImageElement | null {
  const clamped = Math.max(0, Math.min(seq.total - 1, index));
  if (seq.frames[clamped]) return seq.frames[clamped];
  for (let offset = 1; offset < seq.total; offset++) {
    if (clamped - offset >= 0 && seq.frames[clamped - offset]) {
      return seq.frames[clamped - offset];
    }
    if (clamped + offset < seq.total && seq.frames[clamped + offset]) {
      return seq.frames[clamped + offset];
    }
  }
  return seq.poster;
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  kind: ParticleKind,
  particles: Particle[],
  vw: number,
  vh: number,
  t: number,
  opacity: number,
) {
  if (opacity <= 0.02) return;
  ctx.save();
  for (const p of particles) {
    let px = p.x;
    let py = p.y;

    if (kind === "bubbles") {
      p.y -= 0.0003 + Math.abs(p.vy) * 0.7;
      p.x += Math.sin(t * 0.0009 + p.phase) * 0.00018;
      if (p.y < -0.04) {
        p.y = 1.04;
        p.x = Math.random();
      }
      ctx.strokeStyle = `rgba(182, 238, 255, ${p.alpha * opacity * 0.55})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(p.x * vw, p.y * vh, p.r * 1.45, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    }

    if (kind === "petals") {
      p.y += 0.00038 + Math.abs(p.vy) * 0.6;
      p.x -= 0.00028;
      if (p.y > 1.04 || p.x < -0.04) {
        p.y = -0.04;
        p.x = 0.1 + Math.random() * 1.0;
      }
      const rx = p.x * vw + Math.sin(t * 0.001 + p.phase) * 14;
      const ry = p.y * vh;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(t * 0.0012 + p.phase);
      ctx.fillStyle = `rgba(255, 210, 224, ${p.alpha * opacity * 0.7})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 2.1, p.r * 1.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    if (kind === "stars") {
      const twinkle = 0.45 + 0.55 * Math.sin(t * 0.002 + p.phase);
      ctx.fillStyle = `rgba(244, 241, 255, ${p.alpha * twinkle * opacity * 0.65})`;
      ctx.beginPath();
      ctx.arc(px * vw, py * vh, p.r * 0.75, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }

    // fireflies, dust, cloudmotes, dawn
    p.y -= 0.00012 + Math.abs(p.vy) * 0.3;
    p.x += Math.sin(t * 0.0005 + p.phase) * 0.00012;
    if (p.y < -0.04) {
      p.y = 1.04;
      p.x = Math.random();
    }
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.0018 + p.phase);
    const color =
      kind === "fireflies"
        ? `rgba(255, 218, 128, ${p.alpha * pulse * opacity * 0.75})`
        : kind === "dawn"
          ? `rgba(255, 232, 186, ${p.alpha * pulse * opacity * 0.55})`
          : kind === "cloudmotes"
            ? `rgba(238, 244, 255, ${p.alpha * opacity * 0.35})`
            : `rgba(255, 208, 140, ${p.alpha * pulse * opacity * 0.45})`;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x * vw, p.y * vh, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function FilmCanvas({
  progressRef,
  backdropDimRef,
  onInitialLoadProgress,
  onActiveChapter,
}: FilmCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const isMobile =
      window.matchMedia("(max-width: 768px)").matches ||
      window.innerWidth <= 768;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const maxDpr = isMobile ? 1.5 : 2;

    const store: LoadedSequence[] = filmSequences.map((seq) => {
      const total = isMobile ? seq.mobileFrames : seq.desktopFrames;
      return {
        frames: new Array<HTMLImageElement | null>(total).fill(null),
        loadedCount: 0,
        total,
        started: false,
        poster: null,
      };
    });

    const particles = createParticles(isMobile ? 18 : 30);
    let disposed = false;
    let rafId = 0;
    let smoothProgress = progressRef.current;
    let lastChapter = -1;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let initialReady = false;

    const reportInitial = () => {
      if (initialReady || disposed) return;
      const seq0 = store[0];
      const ratio = Math.min(1, seq0.loadedCount / Math.min(seq0.total, 16));
      if (seq0.loadedCount >= 10 || (seq0.poster && seq0.loadedCount >= 4)) {
        initialReady = true;
        onInitialLoadProgress?.(1, true);
      } else {
        onInitialLoadProgress?.(ratio, false);
      }
    };

    const loadPoster = (idx: number) => {
      const entry = store[idx];
      if (entry.poster) return;
      const img = new Image();
      img.decoding = "async";
      img.src = filmSequences[idx].poster;
      img.onload = () => {
        if (disposed) return;
        entry.poster = img;
        reportInitial();
      };
    };

    const loadSequenceFrames = (idx: number, keyframeStride = 1) => {
      if (idx < 0 || idx >= store.length) return;
      const entry = store[idx];
      if (entry.started) return;
      entry.started = true;
      loadPoster(idx);

      const seq = filmSequences[idx];
      // Two-pass progressive loading: keyframes first (every 4th frame), then fill gaps.
      const order: number[] = [];
      for (let i = 0; i < entry.total; i += Math.max(4, keyframeStride)) {
        order.push(i);
      }
      if (!reducedMotion) {
        for (let i = 0; i < entry.total; i++) {
          if (i % Math.max(4, keyframeStride) !== 0) order.push(i);
        }
      }

      let cursor = 0;
      const concurrency = isMobile ? 3 : 6;

      const pump = () => {
        if (disposed || cursor >= order.length) return;
        const frameIdx = order[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = getFrameUrl(seq.id, frameIdx, isMobile);
        img.onload = () => {
          if (disposed) return;
          entry.frames[frameIdx] = img;
          entry.loadedCount += 1;
          if (idx === 0) reportInitial();
          pump();
        };
        img.onerror = () => {
          if (disposed) return;
          pump();
        };
      };

      for (let c = 0; c < concurrency; c++) pump();
    };

    // Load opening sequence immediately, then stream the next sequence shortly after
    loadPoster(0);
    loadSequenceFrames(0, 4);
    const prefetchTimer = window.setTimeout(() => {
      if (!disposed) {
        loadSequenceFrames(1, 4);
        loadPoster(2);
      }
    }, 350);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const CROSSFADE = 0.028; // smooth dissolve window around each sequence boundary

    const drawSequenceAt = (
      idx: number,
      localProgress: number,
      alpha: number,
    ) => {
      if (alpha <= 0.002) return;
      const entry = store[idx];
      const seq = filmSequences[idx];
      const frameIdx = reducedMotion
        ? Math.floor(entry.total * 0.5)
        : Math.round(
            Math.max(0, Math.min(1, localProgress)) * (entry.total - 1),
          );
      const img = findNearestLoaded(entry, frameIdx);
      if (!img) return;

      // Subtle continuous camera push (1.0 -> 1.035) strictly secondary to actual frame motion
      const zoom = reducedMotion ? 1 : 1 + Math.max(0, Math.min(1, localProgress)) * 0.032;

      ctx.save();
      ctx.globalAlpha = alpha;
      drawCoverImage(ctx, img, vw, vh, seq.focalX, seq.focalY, zoom);
      ctx.fillStyle = `rgba(${seq.gradeTint}, ${seq.gradeAlpha})`;
      ctx.fillRect(0, 0, vw, vh);
      ctx.restore();
    };

    const render = (t: number) => {
      if (disposed) return;

      const target = Math.max(0, Math.min(1, progressRef.current));
      smoothProgress += (target - smoothProgress) * (reducedMotion ? 0.35 : 0.14);
      if (Math.abs(target - smoothProgress) < 0.0002) {
        smoothProgress = target;
      }

      // Determine active sequence
      let activeIdx = sequenceRanges.length - 1;
      for (let i = 0; i < sequenceRanges.length; i++) {
        if (smoothProgress <= sequenceRanges[i].end) {
          activeIdx = i;
          break;
        }
      }

      // Progressive prefetch window ahead & behind scroll
      loadSequenceFrames(activeIdx, 4);
      loadSequenceFrames(activeIdx + 1, 4);
      loadPoster(Math.min(filmSequences.length - 1, activeIdx + 2));
      if (activeIdx > 0) loadSequenceFrames(activeIdx - 1, 4);

      if (activeIdx !== lastChapter) {
        lastChapter = activeIdx;
        onActiveChapter?.(activeIdx);
      }

      const range = sequenceRanges[activeIdx];
      const localProgress =
        range.span > 0 ? (smoothProgress - range.start) / range.span : 0;

      // Base fill
      ctx.fillStyle = "#090e1c";
      ctx.fillRect(0, 0, vw, vh);

      // Draw active sequence
      drawSequenceAt(activeIdx, localProgress, 1);

      // Cross-dissolve smoothly into the next sequence near the end of the range
      const distToEnd = range.end - smoothProgress;
      if (activeIdx < sequenceRanges.length - 1 && distToEnd < CROSSFADE) {
        const blend = 1 - Math.max(0, distToEnd / CROSSFADE);
        const eased = blend * blend * (3 - 2 * blend); // smoothstep
        drawSequenceAt(activeIdx + 1, 0, eased);
      } else if (activeIdx > 0) {
        const distFromStart = smoothProgress - range.start;
        if (distFromStart < CROSSFADE) {
          const blend = 1 - Math.max(0, distFromStart / CROSSFADE);
          const eased = blend * blend * (3 - 2 * blend);
          drawSequenceAt(activeIdx - 1, 1, eased);
        }
      }

      // Environmental particles (subtle atmosphere only)
      const dim = Math.max(0, Math.min(1, backdropDimRef.current));
      if (!reducedMotion && dim < 0.9) {
        drawParticles(
          ctx,
          filmSequences[activeIdx].particles,
          particles,
          vw,
          vh,
          t,
          1 - dim * 0.7,
        );
      }

      // Soft cinematic vignette
      const grad = ctx.createRadialGradient(
        vw * 0.5,
        vh * 0.48,
        Math.min(vw, vh) * 0.34,
        vw * 0.5,
        vh * 0.5,
        Math.max(vw, vh) * 0.78,
      );
      grad.addColorStop(0, "rgba(9, 14, 28, 0)");
      grad.addColorStop(1, "rgba(9, 14, 28, 0.52)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);

      // Smooth dim veil when the Screening Room / Soundtrack overlays enter
      if (dim > 0.01) {
        ctx.fillStyle = `rgba(9, 14, 28, ${dim * 0.84})`;
        ctx.fillRect(0, 0, vw, vh);
      }

      rafId = window.requestAnimationFrame(render);
    };

    // Safety fallback so loader never traps the user on slow connections
    const safetyTimer = window.setTimeout(() => {
      if (!initialReady && !disposed) {
        initialReady = true;
        onInitialLoadProgress?.(1, true);
      }
    }, 3200);

    rafId = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.clearTimeout(prefetchTimer);
      window.clearTimeout(safetyTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [progressRef, backdropDimRef, onInitialLoadProgress, onActiveChapter]);

  return (
    <canvas
      ref={canvasRef}
      className="film-canvas"
      aria-hidden="true"
    />
  );
}
