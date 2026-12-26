import { memo, useCallback, useEffect, useRef, useState } from "react";
import { filmSequences, sequenceRanges } from "../config/filmSequences";
import { AmbientAtmosphere } from "./AmbientAtmosphere";
import { Scene01Pixi } from "./Scene01Pixi";

type CinemaStageProps = {
  /** Normalized scroll progress through #film-journey [0..1]. */
  progressRef: React.MutableRefObject<number>;
  /** Smooth veil opacity as user transitions into Screening Room / Credits [0..1]. */
  backdropDimRef: React.MutableRefObject<number>;
  /** Fires when the opening scene is sharp and ready to show. */
  onInitialReady?: () => void;
  /** Fires whenever the active story chapter changes. */
  onActiveChapter?: (index: number) => void;
};

/**
 * Zero-flicker, compositor-friendly cinema stage:
 * - Scene 01 renders the real-time 2.5D PixiJS/WebGL world (`Scene01Pixi`).
 * - Scenes 02–07 render native 1280x720 @ 24 FPS zero-B-frame GOP-4 H.264 MP4s.
 * - Eliminates black-screen flickering completely:
 *   1. The outgoing active scene stays at `opacity: 1` underneath until the
 *      incoming scene overlaps smoothly from `0 -> 1` on a higher z-index.
 *      Combined opacity can NEVER drop below 1.0.
 *   2. Every scene keeps its crisp 1600x900 painted poster ALWAYS rendered
 *      underneath its `<video>` so a seeking/buffering video can never flash black.
 *   3. No React state re-renders inside the scroll/rAF loop for `preload` or `activeIdx`
 *      thrashing — media `preload` stays stable and progressive `.load()` is triggered
 *      imperatively once per scene as the viewer approaches.
 */
export const CinemaStage = memo(function CinemaStage({
  progressRef,
  backdropDimRef,
  onInitialReady,
  onActiveChapter,
}: CinemaStageProps) {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const loadedTriggeredRef = useRef<boolean[]>(
    filmSequences.map((_, i) => i <= 2),
  );
  const scene01LocalRef = useRef(0);
  const veilRef = useRef<HTMLDivElement>(null);
  const videoReadyRef = useRef<Record<number, boolean>>({});
  const initialReportedRef = useRef(false);

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 768,
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mqMob = window.matchMedia("(max-width: 768px)");
    const mqRed = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setIsMobile(mqMob.matches);
      setReducedMotion(mqRed.matches);
    };
    mqMob.addEventListener("change", update);
    mqRed.addEventListener("change", update);
    return () => {
      mqMob.removeEventListener("change", update);
      mqRed.removeEventListener("change", update);
    };
  }, []);

  const markReady = useCallback((idx: number) => {
    videoReadyRef.current[idx] = true;
    const video = videoRefs.current[idx];
    if (video) {
      video.style.opacity = "1";
    }
    if (idx === 0 && !initialReportedRef.current) {
      initialReportedRef.current = true;
      onInitialReady?.();
    }
  }, [onInitialReady]);

  const handleScene01Ready = useCallback(() => markReady(0), [markReady]);

  // Safety release so loader never traps users on slow networks
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!initialReportedRef.current) {
        initialReportedRef.current = true;
        onInitialReady?.();
      }
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onInitialReady]);

  // Smooth 60Hz rAF loop — zero React setState inside tick!
  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let smoothProgress = progressRef.current;
    let lastChapter = -1;
    let lastSettled = 0; // Guaranteed opaque base layer index
    const CROSSFADE = 0.04;

    const ensurePreloaded = (idx: number) => {
      if (idx <= 0 || idx >= filmSequences.length || reducedMotion) return;
      if (loadedTriggeredRef.current[idx]) return;
      const video = videoRefs.current[idx];
      if (!video) return;
      loadedTriggeredRef.current[idx] = true;
      video.preload = "auto";
      video.load();
    };

    const tick = () => {
      if (disposed) return;

      const target = Math.max(0, Math.min(1, progressRef.current));
      smoothProgress += (target - smoothProgress) * (reducedMotion ? 0.45 : 0.16);
      if (Math.abs(target - smoothProgress) < 0.00025) {
        smoothProgress = target;
      }

      // Find active chapter
      let current = sequenceRanges.length - 1;
      for (let i = 0; i < sequenceRanges.length; i++) {
        if (smoothProgress <= sequenceRanges[i].end) {
          current = i;
          break;
        }
      }

      // Progressively warm upcoming & adjacent video buffers imperatively (zero re-render!)
      ensurePreloaded(current);
      ensurePreloaded(current + 1);
      ensurePreloaded(current + 2);
      ensurePreloaded(current - 1);

      if (current !== lastChapter) {
        lastChapter = current;
        onActiveChapter?.(current);
      }

      const range = sequenceRanges[current];
      const local =
        range.span > 0
          ? Math.max(0, Math.min(1, (smoothProgress - range.start) / range.span))
          : 0;

      if (current === 0) {
        scene01LocalRef.current = local;
      }

      // Compute overlapping crossfade strictly on top of the guaranteed-opaque base scene.
      // Base layer always stays at opacity: 1.0 -> mathematically IMPOSSIBLE to expose black!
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

      // Only promote `current` as the new settled base when it's past the fade-in edge
      // (or always when it's Scene 01 Pixi or poster fallback is already visible).
      if (overlayIdx === -1 || overlayAlpha < 0.99) {
        lastSettled = current;
      }

      for (let i = 0; i < filmSequences.length; i++) {
        const layer = layerRefs.current[i];
        const video = videoRefs.current[i];
        if (!layer) continue;

        if (i === lastSettled) {
          layer.style.opacity = "1";
          layer.style.zIndex = "2";
          layer.style.pointerEvents = "none";
        } else if (i === overlayIdx && overlayAlpha > 0.002) {
          layer.style.opacity = overlayAlpha.toFixed(3);
          layer.style.zIndex = "3";
        } else {
          layer.style.opacity = "0";
          layer.style.zIndex = "1";
        }

        // Scrub visible video layers smoothly without overlapping seeks
        if (
          i > 0 &&
          !reducedMotion &&
          video &&
          (i === lastSettled || (i === overlayIdx && overlayAlpha > 0.002)) &&
          video.readyState >= 2 &&
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          !video.seeking
        ) {
          const vLocal =
            i === current
              ? local
              : i === current + 1
                ? 0
                : i === current - 1
                  ? 1
                  : 0;
          const desired = Math.min(
            Math.max(0, video.duration - 0.042),
            vLocal * video.duration,
          );
          if (Math.abs(video.currentTime - desired) > 0.025) {
            video.currentTime = desired;
          }
        }
      }

      // Smooth dim veil strictly for Screening Room / Soundtrack contrast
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
  }, [progressRef, backdropDimRef, reducedMotion, onActiveChapter]);

  return (
    <div className="cinema-stage" aria-hidden="true">
      {filmSequences.map((seq, idx) => {
        const pos = isMobile ? seq.positionMobile : seq.positionDesktop;
        const initialPreload = reducedMotion
          ? "none"
          : idx <= 2
            ? "auto"
            : "metadata";

        return (
          <div
            key={seq.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            className="cinema-layer"
            style={{
              opacity: idx === 0 ? 1 : 0,
              zIndex: idx === 0 ? 2 : 1,
            }}
          >
            {idx === 0 ? (
              <>
                <img
                  className="cinema-poster"
                  src="/assets/layers/scene-01/bg-plate-clean.webp"
                  alt=""
                  loading="eager"
                  decoding="sync"
                  style={{ objectPosition: pos }}
                />
                <Scene01Pixi
                  localProgressRef={scene01LocalRef}
                  onReady={handleScene01Ready}
                />
              </>
            ) : (
              <>
                {/* Crisp 1600x900 painted plate ALWAYS visible underneath — zero black flash ever */}
                <img
                  className="cinema-poster"
                  src={seq.poster}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{ objectPosition: pos }}
                />

                {!reducedMotion && (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    className="cinema-video-layer"
                    src={seq.videoSrc}
                    poster={seq.poster}
                    muted
                    playsInline
                    preload={initialPreload}
                    onLoadedData={() => markReady(idx)}
                    onCanPlay={() => markReady(idx)}
                    style={{
                      objectPosition: pos,
                      opacity: 0,
                    }}
                  />
                )}
              </>
            )}
          </div>
        );
      })}

      {/* Persistent chapter-reactive ambient motion across Chapters 02-07 */}
      <AmbientAtmosphere
        progressRef={progressRef}
        ranges={sequenceRanges}
        backdropDimRef={backdropDimRef}
      />

      {/* Dark veil strictly for Screening Room / Soundtrack contrast */}
      <div className="cinema-release-veil" ref={veilRef} />
    </div>
  );
});
