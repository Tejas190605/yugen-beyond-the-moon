import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AmbientAudio } from "../components/AmbientAudio";
import { Chrome } from "../components/Chrome";
import { CinemaStage } from "../components/CinemaStage";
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

  const [isReady, setIsReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [inReleaseSection, setInReleaseSection] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [failed, setFailed] = useState(false);
  const handlePresent = useCallback((idx: number, p: number) => {
    setIsReady(true);
    setActiveChapter(idx);
    setScrollProgress(p);
  }, []);
  const range = sequenceRanges[activeChapter];
  const local = (scrollProgress - range.start) / range.span;
  const heroOpacity =
    Math.max(0, 1 - local / 0.26) * (activeChapter === 0 ? 1 : 0);
  const chapterOpacity = Math.max(
    0,
    Math.min(
      1,
      (local - (activeChapter === 0 ? 0.26 : 0)) / 0.105,
      (1 - local) / 0.13,
    ),
  );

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

    const audio = audioRef.current;
    if (!audio) return;
    if (next) {
      handleAudioPlay();
      audio.loop = true;
      audio.muted = false;
      if (!audio.volume) audio.volume = 0.55;
      try {
        await audio.play();
      } catch {
        setSoundEnabled(false);
      }
    } else {
      audio.pause();
    }
  }, [soundEnabled, handleAudioPlay]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const sync = () =>
      setSoundEnabled(!el.paused && !el.muted && el.volume > 0);
    const events = ["playing", "pause", "volumechange", "ended"];
    events.forEach((name) => el.addEventListener(name, sync));
    return () => events.forEach((name) => el.removeEventListener(name, sync));
  }, []);

  const jumpToChapter = useCallback((idx: number) => {
    const journey = journeyRef.current;
    if (!journey) return;
    const range = sequenceRanges[idx];
    if (!range) return;
    const targetProgress = range.start + range.span * (idx === 0 ? 0.47 : 0.17);
    const scrollable = journey.offsetHeight - window.innerHeight;
    const top = journey.offsetTop + Math.max(0, scrollable) * targetProgress;
    window.scrollTo({ top, behavior: "instant" });
  }, []);

  const skipToTrailer = useCallback(() => {
    document
      .getElementById("premiere")
      ?.scrollIntoView({ behavior: "instant" });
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
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      // Fall back to copying the link when sharing is unsupported.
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

    // Some browsers attempt native restoration while the React root is
    // still empty. Only restore this tab's saved offset on an actual reload.
    const key = "yugen-position";
    const savePosition = () => {
      try {
        sessionStorage.setItem(key, String(window.scrollY));
      } catch {
        // The browser's native restoration still works with storage disabled.
      }
    };
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navigation?.type === "reload") {
      try {
        const top = Number(sessionStorage.getItem(key));
        if (top > 0) window.scrollTo({ top, behavior: "instant" });
      } catch {
        // Storage may be disabled in embedded views.
      }
    }
    window.addEventListener("pagehide", savePosition);

    const stJourney = ScrollTrigger.create({
      trigger: journey,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
      },
    });

    progressRef.current = stJourney.progress;
    const stRelease = ScrollTrigger.create({
      trigger: releaseEl,
      start: "top bottom",
      end: "top 5%",
      scrub: true,
      onUpdate: (self) => {
        backdropDimRef.current = self.progress;
        setInReleaseSection(self.progress > 0.15);
      },
    });

    const refresh = () => {
      ScrollTrigger.refresh();
      progressRef.current = stJourney.progress;
      backdropDimRef.current = stRelease.progress;
      setInReleaseSection(stRelease.progress > 0.15);
    };
    window.addEventListener("load", refresh);
    const raf = window.requestAnimationFrame(refresh);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      window.removeEventListener("pagehide", savePosition);
      stJourney.kill();
      stRelease.kill();
    };
  }, []);

  // Keyboard chapter navigation (ArrowDown/ArrowUp optional? No, don't hijack native scroll — use '[' and ']' for chapter skip)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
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
      <CinemaStage
        progressRef={progressRef}
        backdropDimRef={backdropDimRef}
        onPresent={handlePresent}
        onFailure={setFailed}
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
          <p className="film-loader-hint">
            {failed ? "The artwork couldn’t load." : "Opening film…"}
          </p>
          {failed && (
            <button className="chrome-pill" onClick={() => location.reload()}>
              Retry
            </button>
          )}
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

      {isReady && failed && !inReleaseSection && (
        <button className="retry" onClick={() => location.reload()}>
          Chapter unavailable · Retry
        </button>
      )}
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
              aria-hidden={heroOpacity <= 0.1}
              className="film-hero-overlay"
              style={{
                opacity: heroOpacity,
                pointerEvents: heroOpacity > 0.1 ? "auto" : "none",
              }}
            >
              <p className="film-hero-eyebrow">
                An animated short · {release.film.year}
              </p>
              <h1 className="film-hero-title">{release.title}</h1>
              <p className="film-hero-subtitle">{release.subtitle}</p>
              <div className="film-hero-actions">
                <button
                  type="button"
                  className="film-cta"
                  tabIndex={heroOpacity > 0.1 ? 0 : -1}
                  onClick={() => jumpToChapter(0)}
                >
                  Begin Journey
                </button>
                <button
                  type="button"
                  className="film-cta film-cta--ghost"
                  tabIndex={heroOpacity > 0.1 ? 0 : -1}
                  onClick={skipToTrailer}
                >
                  Watch Trailer
                </button>
              </div>
              <p className="film-scroll-cue" aria-hidden="true">
                Scroll to board
              </p>
            </div>

            {/* Minimal poetic chapter overlay — visuals carry the story */}
            <div
              data-scene={activeChapter + 1}
              className={`film-chapter-overlay${current.tone === "dawn" ? " is-dawn" : ""}`}
              style={{
                opacity: inReleaseSection ? 0 : chapterOpacity,
              }}
              aria-live="polite"
            >
              <div className="film-chapter-scrim">
                <p className="film-chapter-tag">
                  {current.chapter} · {current.subtitle}
                </p>
                <h2 className="film-chapter-title">{current.title}</h2>
                <p className="film-chapter-line">{current.line}</p>
              </div>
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
              <p className="world-tag">The Return · Credits</p>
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
                  onClick={(e) => {
                    e.preventDefault();
                    videoRef.current?.pause();
                    window.scrollTo({ top: 0, behavior: "instant" });
                    history.replaceState(
                      null,
                      "",
                      location.pathname + location.search,
                    );
                  }}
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
