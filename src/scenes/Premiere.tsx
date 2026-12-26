import { useEffect, useRef, useState } from "react";
import { release } from "../config/release";

type PremiereProps = {
  videoRef: React.RefObject<HTMLVideoElement>;
  onTrailerPlay: () => void;
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function getEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

export function Premiere({ videoRef, onTrailerPlay }: PremiereProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(48);
  const [volume, setVolume] = useState(0.9);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const embedUrl = getEmbedUrl(release.trailerUrl);
  const isDirectVideo = Boolean(release.trailerUrl && !embedUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume;
  }, [videoRef, volume]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    try {
      if (video.paused) {
        onTrailerPlay();
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      if (video.error) setHasError(true);
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const next = Number(event.target.value);
    video.currentTime = next;
    setCurrentTime(next);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setIsMuted(next);
  };

  const handleVolume = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    setVolume(next);
    const video = videoRef.current;
    if (video) {
      video.volume = next;
      if (next > 0 && video.muted) {
        video.muted = false;
        setIsMuted(false);
      }
    }
  };

  const toggleFullscreen = async () => {
    const target = frameRef.current?.parentElement ?? videoRef.current;
    if (!target) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (target.requestFullscreen) {
        await target.requestFullscreen();
      } else {
        (
          videoRef.current as
            (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
        )?.webkitEnterFullscreen?.();
      }
    } catch {
      // Fullscreen may be unavailable in some embedded views.
    }
  };

  const posterSrc = release.poster ?? release.coverArt ?? undefined;

  return (
    <section
      className="scene scene-premiere"
      id="premiere"
      aria-labelledby="premiere-heading"
    >
      {release.scenes.premiere && (
        <img
          className="scene-bg-plate"
          src={release.scenes.premiere.desktop}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="premiere-wash" aria-hidden="true" />

      <div className="premiere-inner">
        <header className="section-head">
          <p className="world-tag">Screening Room · Official Teaser</p>
          <h2 className="section-title" id="premiere-heading">
            The Screening Room
          </h2>
          <p className="section-sub">
            {release.trailerLabel} · {release.film.year} · Fictional concept
            film
          </p>
        </header>

        <div className="premiere-grid">
          <figure className="poster-column">
            <div className="poster-frame">
              {posterSrc && (
                <img
                  className="poster-img"
                  src={posterSrc}
                  alt="YŪGEN — Beyond the Moon theatrical poster featuring Sora and the phantom train Tsukikage beneath the ringed full moon"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <figcaption className="poster-overlay">
                <span className="poster-ja">{release.titleJa}</span>
                <span className="poster-title">{release.title}</span>
                <span className="poster-sub">{release.subtitle}</span>
                <span className="poster-meta">
                  {release.film.genre} · {release.film.year}
                </span>
              </figcaption>
            </div>
            {release.posterDownload && (
              <a
                className="editorial-link"
                href={release.posterDownload}
                download="yugen-poster.jpg"
              >
                Download Poster (JPG)
              </a>
            )}
          </figure>

          <div className="player-column">
            <div className="cinema-frame" ref={frameRef}>
              {isDirectVideo && release.trailerUrl && (
                <>
                  <video
                    ref={videoRef}
                    className="cinema-video"
                    src={release.trailerUrl}
                    poster={release.coverArt ?? undefined}
                    playsInline
                    preload="metadata"
                    onPlay={() => {
                      setIsPlaying(true);
                      onTrailerPlay();
                    }}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onLoadedMetadata={(e) => {
                      setDuration(e.currentTarget.duration || 48);
                      setIsLoading(false);
                    }}
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime)
                    }
                    onWaiting={() => setIsLoading(true)}
                    onCanPlay={() => setIsLoading(false)}
                    onError={() => {
                      setIsLoading(false);
                      setHasError(true);
                    }}
                    onClick={togglePlay}
                  />

                  {!isPlaying && !hasError && (
                    <button
                      type="button"
                      className="video-poster-play"
                      onClick={togglePlay}
                      aria-label="Play concept teaser"
                    >
                      <span className="play-glyph" aria-hidden="true">
                        ▶
                      </span>
                      <span className="play-label">Watch Teaser</span>
                    </button>
                  )}

                  {isLoading && (
                    <div className="video-status" role="status">
                      Buffering…
                    </div>
                  )}

                  {hasError && (
                    <div className="video-status" role="alert">
                      Video could not be loaded.
                    </div>
                  )}
                </>
              )}

              {embedUrl && (
                <iframe
                  className="cinema-embed"
                  src={embedUrl}
                  title={`${release.title} — Teaser`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {isDirectVideo && (
              <div
                className="transport-bar"
                aria-label="Trailer playback controls"
              >
                <button
                  type="button"
                  className="transport-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause teaser" : "Play teaser"}
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>

                <span className="timecode" aria-live="off">
                  {formatTime(currentTime)}
                </span>

                <input
                  type="range"
                  className="seek-slider"
                  min={0}
                  max={duration || 48}
                  step={0.1}
                  value={Math.min(currentTime, duration || 48)}
                  onChange={handleSeek}
                  aria-label="Seek trailer"
                />

                <span className="timecode">{formatTime(duration)}</span>

                <button
                  type="button"
                  className="transport-btn transport-btn--ghost"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute trailer" : "Mute trailer"}
                >
                  {isMuted ? "Muted" : "Audio"}
                </button>

                <input
                  type="range"
                  className="vol-slider"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolume}
                  aria-label="Trailer volume"
                />

                <button
                  type="button"
                  className="transport-btn transport-btn--ghost"
                  onClick={toggleFullscreen}
                  aria-label="Toggle fullscreen"
                >
                  Full
                </button>
              </div>
            )}

            <p className="player-note">
              {release.synopsis} The teaser pairs AI-animated footage with the
              original score.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
