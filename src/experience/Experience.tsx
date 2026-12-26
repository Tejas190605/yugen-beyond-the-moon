import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AmbientAudio } from "../components/AmbientAudio";
import { Chrome } from "../components/Chrome";
import { FilmCanvas } from "../components/FilmCanvas";
import { filmSequences, sequenceRanges } from "../config/filmSequences";
import { release } from "../config/release";
import { ScrollTrigger } from "../lib/gsap";
import { Premiere } from "../scenes/Premiere";
import { Soundtrack } from "../scenes/Soundtrack";

export function Experience() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const releaseRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const progressRef = useRef(0);
  const backdropDimRef = useRef(0);

  const [loadRatio, setLoadRatio] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [inReleaseSection, setInReleaseSection] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [chapterOpacity, setChapterOpacity] = useState(1);
  const [heroOpacity, setHeroOpacity] = useState(1);

  const handleLoadProgress = useCallback((ratio: number, ready: boolean) => {
    setLoadRatio(ratio);
    if (ready) setIsReady(true);
  }, []);

  const handleActiveChapter = useCallback((idx: number) => {
    setActiveChapter(idx);
  }, []);

  // Mute global sound cleanly when user plays the trailer
  const handleTrailerPlay = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    setSoundEnabled(false);
  }, []);

  const handleAudioPlay = useCallback(() => {
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
  }, []);

  const handleToggleSound = useCallback(async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    const audio = audioRef.current;
    if (!audio) return;
    if (next) {
      handleAudioPlay();
      audio.loop = true;
      audio.volume = 0.55;
      try {
        await audio.play();
      } catch {
        // Audio playback may be blocked until gesture; AmbientAudio still honors toggle.
      }
    } else {
      audio.pause();
    }
  }, [soundEnabled, handleAudioPlay]);

  const jumpToChapter = useCallback((idx: number) => {
    const journey = journeyRef.current;
    if (!journey) return;
    const range = sequenceRanges[idx];
    if (!range) return;
    const targetProgress = range.start + range.span * 0.12;
    const scrollable = journey.offsetHeight - window.innerHeight;
    const top = journey.offsetTop + Math.max(0, scrollable) * targetProgress;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const skipToTrailer = useCallback(() => {
    document.getElementById("premiere")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleShare = useCallback(async () => {
    const url = window.location.href.split("#")[0];
    const shareData = {
      title: release.social.title,
      text: release.social.description,
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareNote("Shared.");
        return;
      }
    } catch {
      // User cancelled or share unsupported; fall back to clipboard.
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareNote("Link copied.");
    } catch {
      setShareNote("Copy unavailable.");
    }
    window.setTimeout(() => setShareNote(""), 2600);
  }, []);

  // Drive persistent Canvas progress & release-section backdrop dimming via GSAP ScrollTrigger
  useLayoutEffect(() => {
    const journey = journeyRef.current;
    const releaseEl = releaseRef.current;
    if (!journey || !releaseEl) return;

    const stJourney = ScrollTrigger.create({
      trigger: journey,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
        setScrollProgress(p);

        // Fade opening title gently during the first sequence
        const heroAlpha = Math.max(0, 1 - p / 0.085);
        setHeroOpacity(heroAlpha);

        // Keep chapter caption clean inside each sequence, softer near crossfades
        let local = 0;
        let span = 1;
        for (const r of sequenceRanges) {
          if (p <= r.end) {
            local = r.span > 0 ? (p - r.start) / r.span : 0;
            span = r.span;
            break;
          }
        }
        const edgeFade = Math.min(1, local / 0.14, (1 - local) / 0.14);
        const capAlpha = span > 0 ? Math.max(0, Math.min(1, edgeFade)) : 1;
        setChapterOpacity(p < 0.04 ? 0 : capAlpha);
      },
    });

    const stRelease = ScrollTrigger.create({
      trigger: releaseEl,
      start: "top 88%",
      end: "top 18%",
      scrub: true,
      onUpdate: (self) => {
        backdropDimRef.current = self.progress;
        setInReleaseSection(self.progress > 0.35);
      },
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const raf = window.requestAnimationFrame(refresh);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      stJourney.kill();
      stRelease.kill();
    };
  }, []);

  // Keyboard chapter navigation (ArrowDown/ArrowUp optional? No, don't hijack native scroll — use '[' and ']' for chapter skip)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
      if (e.key === "]") {
        jumpToChapter(Math.min(filmSequences.length - 1, activeChapter + 1));
      } else if (e.key === "[") {
        jumpToChapter(Math.max(0, activeChapter - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeChapter, jumpToChapter]);

  const current = filmSequences[activeChapter];

  return (
    <div className="film-app">
      {/* One persistent fullscreen Canvas carrying all 7 real WebP animation sequences */}
      <FilmCanvas
        progressRef={progressRef}
        backdropDimRef={backdropDimRef}
        onInitialLoadProgress={handleLoadProgress}
        onActiveChapter={handleActiveChapter}
      />

      {/* Optional procedural atmospheric wind bed layered under the real score */}
      <AmbientAudio enabled={soundEnabled} activeChapter={activeChapter} />

      {/* Minimal atmospheric loader — never traps users who want to skip */}
      <div
        className={`film-loader${isReady ? " is-hidden" : ""}`}
        aria-hidden={isReady}
      >
        <div className="film-loader-inner">
          <p className="film-loader-ja">{release.titleJa}</p>
          <p className="film-loader-title">{release.title}</p>
          <div className="film-loader-bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${Math.max(0.08, loadRatio)})` }} />
          </div>
          <p className="film-loader-hint">Preparing film frames…</p>
          <button
            type="button"
            className="chrome-pill chrome-pill--ghost"
            onClick={() => {
              setIsReady(true);
              skipToTrailer();
            }}
          >
            Skip to Trailer
          </button>
        </div>
      </div>

      <Chrome
        activeChapter={activeChapter}
        inReleaseSection={inReleaseSection}
        progress={scrollProgress}
        soundEnabled={soundEnabled}
        onToggleSound={() => void handleToggleSound()}
        onJumpChapter={jumpToChapter}
        onSkipToTrailer={skipToTrailer}
      />

      <main>
        {/* Scroll-driven continuous animated film track */}
        <section
          ref={journeyRef}
          id="film-journey"
          className="film-journey"
          aria-label="YŪGEN interactive animated short film"
        >
          <div className="film-stage-sticky">
            {/* Opening title lockup — floats cleanly over Sequence 01 and fades as you scroll */}
            <div
              className="film-hero-overlay"
              style={{
                opacity: heroOpacity,
                pointerEvents: heroOpacity > 0.1 ? "auto" : "none",
              }}
            >
              <p className="film-hero-eyebrow">
                {release.film.year} · {release.film.genre} · {release.titleJa}
              </p>
              <h1 className="film-hero-title">{release.title}</h1>
              <p className="film-hero-subtitle">{release.subtitle}</p>
              <div className="film-hero-actions">
                <button
                  type="button"
                  className="film-cta"
                  onClick={() => jumpToChapter(0)}
                >
                  Scroll to Begin
                </button>
                <button
                  type="button"
                  className="film-cta film-cta--ghost"
                  onClick={skipToTrailer}
                >
                  Watch Trailer
                </button>
              </div>
              <p className="film-scroll-cue" aria-hidden="true">
                Scroll ↓
              </p>
            </div>

            {/* Minimal poetic chapter overlay — visuals carry the story */}
            <div
              className={`film-chapter-overlay${current.tone === "dawn" ? " is-dawn" : ""}`}
              style={{
                opacity: inReleaseSection ? 0 : chapterOpacity,
              }}
              aria-live="polite"
            >
              <p className="film-chapter-tag">
                {current.chapter} · {current.subtitle}
              </p>
              <h2 className="film-chapter-title">{current.title}</h2>
              <p className="film-chapter-line">{current.line}</p>
            </div>
          </div>
        </section>

        {/* Screening Room, Original Soundtrack & Return / Credits */}
        <div ref={releaseRef} className="film-release-flow">
          <Premiere videoRef={videoRef} onTrailerPlay={handleTrailerPlay} />
          <Soundtrack audioRef={audioRef} onAudioPlay={handleAudioPlay} />

          <section
            className="scene film-credits-scene"
            id="return"
            aria-labelledby="return-heading"
          >
            <div className="return-inner">
              <p className="world-tag">08 · The Return</p>
              <h2 className="closing-line" id="return-heading">
                {release.closingLine}
              </h2>

              <div className="return-actions">
                <a className="return-btn return-btn--primary" href="#premiere">
                  Watch Trailer
                </a>
                <a className="return-btn" href="#soundtrack">
                  Listen to Soundtrack
                </a>
                {release.posterDownload && (
                  <a
                    className="return-btn"
                    href={release.posterDownload}
                    download="yugen-poster.jpg"
                  >
                    Download Poster
                  </a>
                )}
                {release.audioUrl && (
                  <a
                    className="return-btn"
                    href={release.audioUrl}
                    download="yugen-score.mp3"
                  >
                    Download Score
                  </a>
                )}
                <button
                  type="button"
                  className="return-btn"
                  onClick={() => void handleShare()}
                >
                  Share Release
                </button>
                <a
                  className="return-btn return-btn--ghost"
                  href="#film-journey"
                >
                  Replay Film
                </a>
              </div>
              {shareNote && (
                <p className="share-note" role="status">
                  {shareNote}
                </p>
              )}

              <footer className="credits-block" aria-label="Credits">
                <dl className="credits-list">
                  {release.credits.map((credit) => (
                    <div className="credit-row" key={credit.role}>
                      <dt>{credit.role}</dt>
                      <dd>{credit.name}</dd>
                    </div>
                  ))}
                </dl>
                <p className="return-attribution">{release.attribution}</p>
              </footer>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
