import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import { SeatedSora } from "../art/Sora";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { Plate, filmLabel } from "../components/Plate";
import { release } from "../config/release";
import { mountScrub } from "../lib/gsap";

export function CarriageWorld({ children }: { children?: ReactNode }) {
  return (
    <div className="stage stage-carriage">
      <div className="plate-carriage" style={{ position: "absolute", inset: 0 }}>
        {release.scenes.carriage ? (
          <CinematicVideoStage
            clip={cinematicClips["03-carriage"]}
            objectPosition="62% 36%"
          />
        ) : (
          <Plate src={release.scenes.carriage} />
        )}
      </div>
      {release.scenes.carriage ? null : (
        <>
          <div className="interior-panels" aria-hidden="true" />
          <div className="floor" aria-hidden="true" />
          <div className="rack" aria-hidden="true" />
          <div className="globe-lamp" aria-hidden="true" />
          <div className="seat" aria-hidden="true" />
          <div className="window-slot">
            <div className="window-cam">
              <div className="window">
                <div className="scenery scenery-sky" aria-hidden="true">
                  <span className="win-moon" />
                </div>
                <svg className="scenery scenery-hills" viewBox="0 0 1800 420" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    fill="#5a456e"
                    d="M0 250 C220 160 420 210 680 140 C980 70 1200 190 1500 120 C1660 90 1740 140 1800 110 L1800 420 L0 420 Z"
                  />
                  <path
                    fill="#2c3148"
                    d="M0 300 C260 230 520 280 860 210 C1180 150 1460 250 1800 190 L1800 420 L0 420 Z"
                  />
                </svg>
                <svg className="scenery scenery-near" viewBox="0 0 1800 420" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 300 H1800" stroke="#e6d3b4" strokeWidth="5" />
                  {Array.from({ length: 16 }, (_, i) => (
                    <g key={i} transform={`translate(${i * 120} 0)`}>
                      <rect x="48" y="150" width="7" height="160" fill="#241910" />
                      <path d="M24 150 H78" stroke="#241910" strokeWidth="5" />
                      <circle cx="78" cy="148" r="3.5" fill="#ffcf87" />
                    </g>
                  ))}
                  <rect x="250" y="230" width="86" height="52" fill="#1a120f" />
                  <rect x="266" y="242" width="16" height="18" fill="#ffcf87" />
                  <rect x="292" y="242" width="16" height="18" fill="#f4b860" />
                  <rect x="980" y="214" width="110" height="64" fill="#22160f" />
                  <rect x="998" y="228" width="18" height="20" fill="#ffe0b0" />
                  <rect x="1028" y="228" width="18" height="20" fill="#f0a35a" />
                </svg>
              </div>
            </div>
          </div>
          <SeatedSora className="sora-seated" />
        </>
      )}
      {children}
    </div>
  );
}

export function Traveller() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return mountScrub(root, (tl) => {
      if (release.scenes.carriage) {
        tl.to(".plate-carriage", { scale: 1.07, duration: 1 }, 0);
      } else {
        tl.to(".window-cam", { scale: 1.07, duration: 1 }, 0);
        tl.to(".scenery-hills", { xPercent: -16, duration: 1 }, 0);
        tl.to(".scenery-near", { xPercent: -34, duration: 1 }, 0);
        tl.to(".win-moon", { x: -50, duration: 1 }, 0);
      }
    });
  }, []);

  return (
    <section
      ref={rootRef}
      className="scene scene-carriage"
      data-scene="03"
      data-art={release.scenes.carriage ? "plate" : "procedural-stand-in"}
      aria-label="The Traveller. Inside the warm carriage, with the night moving past the window."
    >
      <CarriageWorld>
        <div className="carriage-copy">
          {release.carriageLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </CarriageWorld>
    </section>
  );
}

export function PremiereHold() {
  return (
    <section
      id="premiere"
      className="scene scene-hold"
      tabIndex={-1}
      data-scene="06-hold"
      aria-label="The premiere continues after this sequence."
    >
      <div className="stage stage-observatory-hold" style={{ position: "relative", background: "linear-gradient(180deg, #10102b 0%, #1a1626 100%)", display: "flex", alignItems: "center" }}>
        <div className="carriage-copy hold-copy" style={{ position: "relative", bottom: "auto", left: "auto", margin: "0 auto", textAlign: "center" }}>
          <p className="hold-kicker">{filmLabel()}</p>
          <p className="hold-line">{release.holdLine}</p>
          <p className="attribution" style={{ margin: "1rem auto 0" }}>{release.attribution}</p>
        </div>
      </div>
    </section>
  );
}
