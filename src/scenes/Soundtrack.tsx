import { useEffect, useRef, useState } from "react";
import { release } from "../config/release";

type SoundtrackProps = {
  audioRef: React.RefObject<HTMLAudioElement>;
  onAudioPlay: () => void;
};

const FALLBACK_PEAKS = Array.from({ length: 96 }, (_, i) => {
  const wave = Math.sin(i * 0.24) * 0.28 + Math.cos(i * 0.11) * 0.2;
  return Math.max(0.14, Math.min(0.92, 0.48 + wave));
});

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function Soundtrack({ audioRef, onAudioPlay }: SoundtrackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const [peaks, setPeaks] = useState<number[]>(FALLBACK_PEAKS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(48);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!release.audioWaveformUrl) return;
    let active = true;
    fetch(release.audioWaveformUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.peaks)) return;
        const normalized = data.peaks.map((p: number) =>
          Math.max(0.1, Math.min(1, Number(p) || 0.1)),
        );
        if (normalized.length > 0) setPeaks(normalized);
        if (typeof data.duration === "number" && data.duration > 0) {
          setDuration(data.duration);
        }
      })
      .catch(() => {
        // Keep fallback waveform bars if fetch fails.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [audioRef, volume]);

  // Subtle floating golden motes paused offscreen and under reduced motion
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motes = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.1,
      vy: 0.00018 + Math.random() * 0.00032,
      drift: Math.random() * Math.PI * 2,
      a: 0.18 + Math.random() * 0.42,
    }));

    let rafId = 0;
    let visible = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      if (!visible) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy;
        if (m.y < -0.04) {
          m.y = 1.04;
          m.x = Math.random();
        }
        const px = (m.x + Math.sin(t * 0.00045 + m.drift) * 0.025) * w;
        const py = m.y * h;
        ctx.fillStyle = `rgba(244, 184, 96, ${m.a})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);

    const updateMotion = () => {
      window.cancelAnimationFrame(rafId);
      if (motion.matches) ctx.clearRect(0, 0, canvas.width, canvas.height);
      else if (visible) rafId = window.requestAnimationFrame(draw);
    };
    motion.addEventListener("change", updateMotion);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        updateMotion();
      },
      { threshold: 0.05 },
    );
    io.observe(section);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", updateMotion);
      io.disconnect();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;
    try {
      if (audio.paused) {
        onAudioPlay();
        audio.loop = false;
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      if (audio.error) setHasError(true);
    }
  };

  const seekFromClientX = (clientX: number) => {
    const el = waveRef.current;
    const audio = audioRef.current;
    if (!el || !audio || !duration) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const next = ratio * duration;
    audio.currentTime = next;
    setCurrentTime(next);
  };

  const handleWaveformKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      audio.currentTime = Math.min(duration, audio.currentTime + 4);
      setCurrentTime(audio.currentTime);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - 4);
      setCurrentTime(audio.currentTime);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      void togglePlay();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !audio.muted;
    audio.muted = next;
    setIsMuted(next);
  };

  const handleVolume = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    setVolume(next);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = next;
      if (next > 0 && audio.muted) {
        audio.muted = false;
        setIsMuted(false);
      }
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <section
      ref={sectionRef}
      className="scene scene-soundtrack"
      id="soundtrack"
      aria-labelledby="soundtrack-heading"
    >
      <canvas className="world-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="soundtrack-wash" aria-hidden="true" />

      <div className="soundtrack-inner">
        <header className="section-head">
          <p className="world-tag">Original Soundtrack</p>
          <h2 className="section-title" id="soundtrack-heading">
            {release.soundtrackTitle}
          </h2>
          <p className="section-sub">{release.soundtrackSubtitle}</p>
        </header>

        <div className="soundtrack-grid">
          <div className="album-stage">
            <div
              className={`vinyl-disc${isPlaying ? " is-spinning" : ""}`}
              aria-hidden="true"
            >
              <div className="vinyl-label">
                <span>{release.titleJa}</span>
              </div>
            </div>
            {release.scenes.soundtrack && (
              <img
                className="album-cover"
                src={release.scenes.soundtrack.desktop}
                alt="Echoes of the Journey album cover featuring a warm antique brass gramophone releasing golden musical motes and sakura petals"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>

          <div className="score-panel">
            <audio
              onVolumeChange={(e) => {
                setVolume(e.currentTarget.volume);
                setIsMuted(e.currentTarget.muted);
              }}
              ref={audioRef}
              src={release.audioUrl ?? undefined}
              preload="metadata"
              onPlay={() => {
                setIsPlaying(true);
                onAudioPlay();
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration > 0) {
                  setDuration(e.currentTarget.duration);
                }
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onError={() => setHasError(true)}
            />

            <div className="score-head">
              <button
                type="button"
                className="score-play-btn"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
              >
                <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
                <span>{isPlaying ? "Pause" : "Listen"}</span>
              </button>

              <div className="score-meta">
                <span className="score-name">{release.title} — Main Theme</span>
                <span className="timecode">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
            </div>

            <div
              ref={waveRef}
              className="waveform"
              role="slider"
              tabIndex={0}
              aria-label="Soundtrack waveform seek bar"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={(e) => seekFromClientX(e.clientX)}
              onKeyDown={handleWaveformKeyDown}
            >
              {peaks.map((peak, index) => {
                const pos = index / peaks.length;
                const active = pos <= progressRatio;
                return (
                  <span
                    key={index}
                    className={`wave-bar${active ? " is-active" : ""}`}
                    style={{ height: `${Math.round(peak * 100)}%` }}
                  />
                );
              })}
            </div>

            {hasError && (
              <p className="video-status-inline" role="alert">
                Audio track could not be loaded.
              </p>
            )}

            <div className="score-footer">
              <div className="score-vol">
                <button
                  type="button"
                  className="transport-btn transport-btn--ghost"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute soundtrack" : "Mute soundtrack"}
                >
                  {isMuted ? "Muted" : "Volume"}
                </button>
                <input
                  type="range"
                  className="vol-slider"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolume}
                  aria-label="Soundtrack volume"
                />
              </div>

              {release.audioUrl && (
                <a
                  className="editorial-link"
                  href={release.audioUrl}
                  download="yugen-score.mp3"
                >
                  Download MP3
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
