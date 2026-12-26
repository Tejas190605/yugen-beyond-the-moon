import { filmSequences } from "../config/filmSequences";
import { release } from "../config/release";

type ChromeProps = {
  activeChapter: number;
  inReleaseSection: boolean;
  progress: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onJumpChapter: (index: number) => void;
  onSkipToTrailer: () => void;
};

export function Chrome({
  activeChapter,
  inReleaseSection,
  progress,
  soundEnabled,
  onToggleSound,
  onJumpChapter,
  onSkipToTrailer,
}: ChromeProps) {
  return (
    <>
      <a className="skip" href="#premiere">
        Skip to trailer
      </a>

      <header className="chrome film-chrome">
        <a className="wordmark" href="#film-journey">
          <span>{release.title}</span>
          <span aria-hidden="true"> · </span>
          <span className="ja">{release.titleJa}</span>
        </a>

        <div className="chrome-actions">
          <button
            type="button"
            className={`chrome-pill${soundEnabled ? " is-active" : ""}`}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute soundtrack and ambience" : "Enable soundtrack and ambience"}
          >
            <span className="chrome-dot" aria-hidden="true" />
            <span>{soundEnabled ? "Sound On" : "Sound Off"}</span>
          </button>

          <button
            type="button"
            className="chrome-pill chrome-pill--ghost"
            onClick={onSkipToTrailer}
          >
            Skip to Trailer
          </button>
        </div>
      </header>

      {!inReleaseSection && (
        <nav className="chapter-rail" aria-label="Film chapters">
          {filmSequences.map((seq, idx) => {
            const active = idx === activeChapter;
            return (
              <button
                key={seq.id}
                type="button"
                className={`chapter-dot${active ? " is-active" : ""}`}
                onClick={() => onJumpChapter(idx)}
                aria-label={`Chapter ${seq.chapter}: ${seq.title}`}
                aria-current={active ? "step" : undefined}
              >
                <span className="chapter-dot-pip" aria-hidden="true" />
                <span className="chapter-dot-label">
                  {seq.chapter} · {seq.title}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      <div className="progress-track" aria-hidden="true">
        <div
          className="progress-fill"
          style={{ transform: `scaleY(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>
    </>
  );
}
