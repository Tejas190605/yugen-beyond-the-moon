import { useState } from "react";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { release } from "../config/release";

export function ReturnSunrise() {
  const [shareNote, setShareNote] = useState<string>("");

  const handleShare = async () => {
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
      // Fall through to clipboard copy if user cancels or share is unsupported.
    }

    try {
      await navigator.clipboard.writeText(url);
      setShareNote("Link copied.");
    } catch {
      setShareNote("Copy unavailable.");
    }
    window.setTimeout(() => setShareNote(""), 2600);
  };

  return (
    <section
      className="scene scene-return"
      id="return"
      aria-labelledby="return-heading"
    >
      {release.scenes.sunrise && (
        <CinematicVideoStage
          clip={cinematicClips["08-return"]}
          objectPosition="36% 42%"
          alt="Sora standing in a misty sunrise meadow watching the phantom train Tsukikage recede along the golden ridge"
        />
      )}
      <div className="return-wash" aria-hidden="true" />

      <div className="return-inner">
        <p className="world-tag world-tag--dawn">08 · The Return</p>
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
          <button
            type="button"
            className="return-btn"
            onClick={() => void handleShare()}
          >
            Share Release
          </button>
          <a className="return-btn return-btn--ghost" href="#invitation">
            Experience Again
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
  );
}
