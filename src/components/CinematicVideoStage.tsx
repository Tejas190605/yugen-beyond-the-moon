import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CinematicClipSpec } from "../config/cinematic";
import { ScrollTrigger } from "../lib/gsap";

type CinematicVideoStageProps = {
  clip: CinematicClipSpec;
  /** Optional scroll trigger container ref (defaults to parent section). */
  triggerRef?: React.RefObject<HTMLElement>;
  /** CSS object-position to preserve Sora / Moon / focal framing across viewports. */
  objectPosition?: string;
  /** Prioritize loading (true for Scene 01 above-the-fold). */
  priority?: boolean;
  /** Extra CSS class name on the underlying media layer. */
  className?: string;
  /** Accessible alt text when showing poster fallback. */
  alt?: string;
};

/**
 * Reusable full-viewport cinematic video stage built for externally generated
 * short-GOP MP4 footage (Google Flow / Veo / Omni Flash 1.2).
 *
 * Strategy chosen:
 * - Short-GOP H.264 MP4 scrubbing (`-g 6 -keyint_min 6 -sc_threshold 0 -an -movflags +faststart`)
 *   throttled via `requestAnimationFrame` for forward/reverse frame seeking with far lower RAM
 *   overhead than decoding hundreds of full-res Canvas PNG frames on mobile Safari/Chrome.
 * - Keeps the original high-resolution WebP poster rendered underneath at all times so there
 *   are zero black flashes, zero layout shifts, and graceful fallback when a clip is not yet
 *   enabled or fails to decode.
 * - Automatically falls back to the static poster under `prefers-reduced-motion: reduce`.
 */
export function CinematicVideoStage({
  clip,
  triggerRef,
  objectPosition = "center 48%",
  priority = false,
  className = "",
  alt = "",
}: CinematicVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const shouldRenderVideo = clip.enabled && !hasError && !reducedMotion;

  useLayoutEffect(() => {
    if (!shouldRenderVideo || clip.mode !== "scroll-scrub") return;
    const video = videoRef.current;
    const triggerEl = triggerRef?.current ?? video?.closest("section");
    if (!video || !triggerEl) return;

    let rafId = 0;
    let targetTime = 0;

    const applySeek = () => {
      rafId = 0;
      if (video.readyState >= 2 && Number.isFinite(video.duration)) {
        const clamped = Math.min(video.duration, Math.max(0, targetTime));
        if (Math.abs(video.currentTime - clamped) > 0.016) {
          video.currentTime = clamped;
        }
      }
    };

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (!Number.isFinite(video.duration) || video.duration <= 0) return;
        targetTime = self.progress * video.duration;
        if (!rafId) {
          rafId = window.requestAnimationFrame(applySeek);
        }
      },
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      st.kill();
    };
  }, [shouldRenderVideo, clip.mode, triggerRef]);

  return (
    <div
      className={`cinematic-stage ${className}`.trim()}
      data-clip-id={clip.id}
      data-clip-mode={clip.mode}
      data-clip-ready={shouldRenderVideo && isReady ? "true" : "false"}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Always-visible painted WebP poster prevents black flashes on load/seek */}
      <img
        src={clip.poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
        }}
      />

      {shouldRenderVideo && (
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          loop={clip.mode === "idle-loop"}
          autoPlay={clip.mode === "idle-loop"}
          preload={priority ? "auto" : "metadata"}
          onLoadedData={() => setIsReady(true)}
          onError={() => setHasError(true)}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            opacity: isReady ? 1 : 0,
            transition: "opacity 0.35s ease",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
