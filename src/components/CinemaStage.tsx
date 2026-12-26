import { memo, useCallback, useEffect, useRef } from "react";
import { filmSequences, sequenceRanges } from "../config/filmSequences";
import { Chapter02Carriage } from "../scenes/chapters/Chapter02Carriage";
import { Chapter03MemorySea } from "../scenes/chapters/Chapter03MemorySea";
import { Chapter04Bridge } from "../scenes/chapters/Chapter04Bridge";
import { Chapter05Clouds } from "../scenes/chapters/Chapter05Clouds";
import { Chapter06Observatory } from "../scenes/chapters/Chapter06Observatory";
import { Chapter07FirstLight } from "../scenes/chapters/Chapter07FirstLight";
import { Scene01Pixi } from "./Scene01Pixi";

type CinemaStageProps = {
  /** Normalized scroll progress through #film-journey [0..1]. */
  progressRef: React.MutableRefObject<number>;
  /** Smooth veil opacity as user transitions into Screening Room / Credits [0..1]. */
  backdropDimRef: React.MutableRefObject<number>;
  /** Fires once the opening scene is mounted and ready. */
  onInitialReady?: () => void;
  /** Fires whenever the active story chapter changes. */
  onActiveChapter?: (index: number) => void;
};

/**
 * Permanently mounted, zero-flicker interactive chapter host.
 *
 * Renders all 7 dedicated scene modules (no video substitutes, no AmbientAtmosphere
 * crutches, no React re-renders inside scroll/rAF):
 *   - Ch 01: `Scene01Pixi` (PixiJS/WebGL 2.5D world)
 *   - Ch 02: `Chapter02Carriage` (masked window scenery, vibration, highlights, lantern)
 *   - Ch 03: `Chapter03MemorySea` (moving train on viaduct, fish, jellyfish, bubbles, rays)
 *   - Ch 04: `Chapter04Bridge` (scroll-driven lantern release, water ripples, petals)
 *   - Ch 05: `Chapter05Clouds` (moving train on sky viaduct, multi-depth clouds, pull-out)
 *   - Ch 06: `Chapter06Observatory` (rotating brass arc, ascending memory lights, moon bloom)
 *   - Ch 07: `Chapter07FirstLight` (dawn lighting shift, departing train, lantern dim, birds)
 */
export const CinemaStage = memo(function CinemaStage({
  progressRef,
  backdropDimRef,
  onInitialReady,
  onActiveChapter,
}: CinemaStageProps) {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const veilRef = useRef<HTMLDivElement>(null);
  const initialReportedRef = useRef(false);

  // Per-chapter local progress refs (zero React state updates during scrolling!)
  const p0 = useRef(0);
  const p1 = useRef(0);
  const p2 = useRef(0);
  const p3 = useRef(0);
  const p4 = useRef(0);
  const p5 = useRef(0);
  const p6 = useRef(0);
  const chapterProgressRefs = useRef([p0, p1, p2, p3, p4, p5, p6]);

  const handleScene01Ready = useCallback(() => {
    if (!initialReportedRef.current) {
      initialReportedRef.current = true;
      onInitialReady?.();
    }
  }, [onInitialReady]);

  // Safety release so loader never traps users on slow GPUs
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!initialReportedRef.current) {
        initialReportedRef.current = true;
        onInitialReady?.();
      }
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onInitialReady]);

  // Single 60Hz rAF loop feeding all 7 chapter progress refs & guaranteed-opaque crossfades
  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let smoothProgress = progressRef.current;
    let lastChapter = -1;
    let lastSettled = 0;
    const CROSSFADE = 0.04;

    const tick = () => {
      if (disposed) return;

      const target = Math.max(0, Math.min(1, progressRef.current));
      smoothProgress += (target - smoothProgress) * 0.16;
      if (Math.abs(target - smoothProgress) < 0.00025) {
        smoothProgress = target;
      }

      // Update every chapter's normalized local progress ref directly
      for (let i = 0; i < sequenceRanges.length; i++) {
        const r = sequenceRanges[i];
        const lp =
          r.span > 0
            ? Math.max(0, Math.min(1, (smoothProgress - r.start) / r.span))
            : 0;
        chapterProgressRefs.current[i].current = lp;
      }

      let current = sequenceRanges.length - 1;
      for (let i = 0; i < sequenceRanges.length; i++) {
        if (smoothProgress <= sequenceRanges[i].end) {
          current = i;
          break;
        }
      }

      if (current !== lastChapter) {
        lastChapter = current;
        onActiveChapter?.(current);
      }

      // Guaranteed-opaque base crossfade (combined opacity can never drop below 1.0)
      const range = sequenceRanges[current];
      let overlayIdx = -1;
      let overlayAlpha = 0;

      const distToEnd = range.end - smoothProgress;
      const distFromStart = smoothProgress - range.start;

      if (current < sequenceRanges.length - 1 && distToEnd < CROSSFADE) {
        const blend = 1 - Math.max(0, distToEnd / CROSSFADE);
        overlayIdx = current + 1;
        overlayAlpha = blend * blend * (3 - 2 * blend);
      } else if (current > 0 && distFromStart < CROSSFADE) {
        const blend = 1 - Math.max(0, distFromStart / CROSSFADE);
        overlayIdx = current - 1;
        overlayAlpha = blend * blend * (3 - 2 * blend);
      }

      if (overlayIdx === -1 || overlayAlpha < 0.99) {
        lastSettled = current;
      }

      for (let i = 0; i < filmSequences.length; i++) {
        const layer = layerRefs.current[i];
        if (!layer) continue;
        if (i === lastSettled) {
          layer.style.opacity = "1";
          layer.style.zIndex = "2";
        } else if (i === overlayIdx && overlayAlpha > 0.002) {
          layer.style.opacity = overlayAlpha.toFixed(3);
          layer.style.zIndex = "3";
        } else {
          layer.style.opacity = "0";
          layer.style.zIndex = "1";
        }
      }

      const veil = veilRef.current;
      if (veil) {
        const dim = Math.max(0, Math.min(1, backdropDimRef.current));
        veil.style.opacity = (dim * 0.88).toFixed(3);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [progressRef, backdropDimRef, onActiveChapter]);

  return (
    <div className="cinema-stage" aria-hidden="true">
      {/* Chapter 01 — Real-time PixiJS/WebGL 2.5D world */}
      <div
        ref={(el) => { layerRefs.current[0] = el; }}
        className="cinema-layer"
        style={{ opacity: 1, zIndex: 2 }}
      >
        <img
          className="cinema-poster"
          src="/assets/layers/scene-01/bg-plate-clean.webp"
          alt=""
          loading="eager"
          decoding="sync"
          style={{ objectPosition: "50% 42%" }}
        />
        <Scene01Pixi localProgressRef={p0} onReady={handleScene01Ready} />
      </div>

      {/* Chapter 02 — Interactive Carriage Interior */}
      <div
        ref={(el) => { layerRefs.current[1] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter02Carriage localProgressRef={p1} />
      </div>

      {/* Chapter 03 — Interactive Memory Sea */}
      <div
        ref={(el) => { layerRefs.current[2] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter03MemorySea localProgressRef={p2} />
      </div>

      {/* Chapter 04 — Interactive Bridge of Returns */}
      <div
        ref={(el) => { layerRefs.current[3] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter04Bridge localProgressRef={p3} />
      </div>

      {/* Chapter 05 — Interactive Above the Clouds */}
      <div
        ref={(el) => { layerRefs.current[4] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter05Clouds localProgressRef={p4} />
      </div>

      {/* Chapter 06 — Interactive Beyond the Moon */}
      <div
        ref={(el) => { layerRefs.current[5] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter06Observatory localProgressRef={p5} />
      </div>

      {/* Chapter 07 — Interactive First Light */}
      <div
        ref={(el) => { layerRefs.current[6] = el; }}
        className="cinema-layer"
        style={{ opacity: 0, zIndex: 1 }}
      >
        <Chapter07FirstLight localProgressRef={p6} />
      </div>

      {/* Dark veil strictly for Screening Room / Soundtrack contrast */}
      <div className="cinema-release-veil" ref={veilRef} />
    </div>
  );
});
