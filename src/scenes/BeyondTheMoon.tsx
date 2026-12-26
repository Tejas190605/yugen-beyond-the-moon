import { useLayoutEffect, useRef } from "react";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { Starfield } from "../art/Starfield";
import { mountScrub } from "../lib/gsap";

export function BeyondTheMoon() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return mountScrub(root, (tl) => {
      tl.fromTo(".plate-observatory", { scale: 1.0, yPercent: 0 }, { scale: 1.09, yPercent: -2.2, duration: 1 }, 0);
      tl.fromTo(".moon-climax-copy", { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.45 }, 0.16);
    });
  }, []);

  return (
    <section
      ref={rootRef}
      className="scene scene-world scene-observatory"
      data-scene="05"
      aria-label="Beyond the Moon — Celestial Observatory"
    >
      <div className="stage">
        <div className="world-plate plate-observatory">
          <CinematicVideoStage
            clip={cinematicClips["07-observatory"]}
            triggerRef={rootRef}
            objectPosition="54% 42%"
          />
        </div>
        <Starfield density={45} />
        <div className="world-wash world-wash--moon" aria-hidden="true" />
        <div className="world-copy moon-climax-copy">
          <p className="world-tag">05 · Beyond the Moon</p>
          <p className="world-line">
            Some journeys take us beyond the world. Others bring us closer to ourselves.
          </p>
        </div>
      </div>
    </section>
  );
}
