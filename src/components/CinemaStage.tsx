import { useEffect, useRef, useState } from "react";
import { filmSequences, sequenceRanges } from "../config/filmSequences";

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
 * Full-native-resolution (1280x720 @ 24 FPS) hardware-accelerated cinema stage.
 *
 * Replaces downscaled 8fps/6fps WebP sequences and eliminates every blur-causing
 * wash, heavy vignette, and artificial CSS/canvas zoom. Each scene uses a crisp
 * zero-B-frame GOP-4 H.264 MP4 scrubbed deterministically in both directions via
 * `requestAnimationFrame` with seek-in-flight protection so motion stays smooth
 * and memory stays bounded (only active +/- 1 videos preload eagerly).
 */
export function CinemaStage({
  progressRef,
  backdropDimRef,
  onInitialReady,
  onActiveChapter,
}: CinemaStageProps) {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const veilRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 768,
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [readyMap, setReadyMap] = useState<Record<number, boolean>>({});
  const initialReportedRef = useRef(false);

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

  const markReady = (idx: number) => {
    setReadyMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
    if (idx === 0 && !initialReportedRef.current) {
      initialReportedRef.current = true;
      onInitialReady?.();
    }
  };

  // Safety release so loader never traps users on slow networks
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!initialReportedRef.current) {
        initialReportedRef.current = true;
        onInitialReady?.();
      }
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [onInitialReady]);

  // Smooth 60Hz rAF loop syncing scroll progress directly to native 24fps video frames & crossfades
  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let smoothProgress = progressRef.current;
    let lastChapter = -1;
    const CROSSFADE = 0.032;

    const tick = () => {
      if (disposed) return;

      const target = Math.max(0, Math.min(1, progressRef.current));
      smoothProgress += (target - smoothProgress) * (reducedMotion ? 0.4 : 0.16);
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

      if (current !== lastChapter) {
        lastChapter = current;
        setActiveIdx(current);
        onActiveChapter?.(current);
      }

      // Compute clean crossfade opacities + seek only visible videos
      for (let i = 0; i < filmSequences.length; i++) {
        const layer = layerRefs.current[i];
        const video = videoRefs.current[i];
        const range = sequenceRanges[i];
        if (!layer) continue;

        let alpha = 0;
        let local = 0;

        if (i === current) {
          alpha = 1;
          local =
            range.span > 0
              ? Math.max(0, Math.min(1, (smoothProgress - range.start) / range.span))
              : 0;
        } else if (
          i === current + 1 &&
          range.start - smoothProgress < CROSSFADE
        ) {
          const blend = 1 - Math.max(0, (range.start - smoothProgress) / CROSSFADE);
          alpha = blend * blend * (3 - 2 * blend);
          local = 0;
        } else if (
          i === current - 1 &&
          smoothProgress - range.end < CROSSFADE
        ) {
          const blend = 1 - Math.max(0, (smoothProgress - range.end) / CROSSFADE);
          alpha = blend * blend * (3 - 2 * blend);
          local = 1;
        }

        layer.style.opacity = alpha > 0.002 ? alpha.toFixed(3) : "0";
        layer.style.visibility = alpha > 0.002 ? "visible" : "hidden";

        // Seek active/fading video without queueing overlapping seeks
        if (
          !reducedMotion &&
          video &&
          alpha > 0.002 &&
          video.readyState >= 2 &&
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          !video.seeking
        ) {
          const desired = Math.min(
            Math.max(0, video.duration - 0.042),
            local * video.duration,
          );
          if (Math.abs(video.currentTime - desired) > 0.025) {
            video.currentTime = desired;
          }
        }
      }

      // Smooth dim veil ONLY once user enters the Screening Room / Soundtrack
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
        // Progressive memory-safe loading: only load active +/- 1 videos eagerly
        const isNear = Math.abs(idx - activeIdx) <= 1;
        const preload = reducedMotion ? "none" : isNear ? "auto" : "metadata";
        const videoReady = Boolean(readyMap[idx]);

        return (
          <div
            key={seq.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            className="cinema-layer"
            style={{
              opacity: idx === 0 ? 1 : 0,
              visibility: idx === 0 ? "visible" : "hidden",
            }}
          >
            {/* Full-resolution 1600x900 painted plate prevents any flash while MP4 buffer warms */}
            <img
              className="cinema-poster"
              src={seq.poster}
              alt=""
              loading={idx <= 1 ? "eager" : "lazy"}
              decoding={idx === 0 ? "sync" : "async"}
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
                preload={preload}
                onLoadedData={() => markReady(idx)}
                onCanPlay={() => markReady(idx)}
                style={{
                  objectPosition: pos,
                  opacity: videoReady ? 1 : 0,
                }}
              />
            )}
          </div>
        );
      })}

      {/* Dark veil strictly for Screening Room / Soundtrack contrast */}
      <div className="cinema-release-veil" ref={veilRef} />
    </div>
  );
}
