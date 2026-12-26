import { useLayoutEffect, useRef } from "react";
import { Starfield } from "../art/Starfield";
import { Train } from "../art/Train";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { Plate } from "../components/Plate";
import { release } from "../config/release";
import { mountScrub } from "../lib/gsap";

const LANTERNS = [
  { left: "16%", top: "46%" },
  { left: "24%", top: "42%" },
  { left: "33%", top: "48%" },
  { left: "41%", top: "40%" },
  { left: "57%", top: "50%" },
  { left: "66%", top: "44%" },
  { left: "74%", top: "52%" },
];

function StationArt() {
  return (
    <svg className="landscape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path fill="#1c2744" d="M0 430 L180 390 L320 450 L520 340 L760 460 L980 370 L1200 450 L1420 360 L1600 430 L1600 640 L0 640 Z" />
      <path d="M120 470 Q460 300 820 455 L780 488 Q450 340 170 492 Z" fill="#4a2a22" />
      <path d="M150 486 H790 V640 H150 Z" fill="#2a1814" />
      <path d="M760 500 Q1040 390 1280 530 L1240 556 Q1040 440 800 548 Z" fill="#3d241c" />
      <path d="M800 548 H1240 V650 H800 Z" fill="#241612" />
      {[210, 330, 470, 620, 900, 1080].map((x) => (
        <rect key={x} x={x} y="500" width="16" height="150" fill="#5a3a2a" />
      ))}
      <rect x="250" y="545" width="70" height="90" fill="#140e12" />
      <rect x="390" y="530" width="90" height="54" fill="#f4b860" opacity="0.28" />
      <rect x="560" y="530" width="90" height="54" fill="#ffd59a" opacity="0.22" />
      <rect x="930" y="575" width="80" height="48" fill="#ffd7a8" opacity="0.2" />
      <path d="M250 545 h70 M390 530 h90 M560 530 h90" stroke="#e6c98a" strokeWidth="2" opacity="0.5" />
      {[180, 360, 540, 700].map((x) => (
        <path key={x} d={`M${x} 492 v28`} stroke="#6b2a32" strokeWidth="8" />
      ))}
      <rect x="0" y="648" width="1600" height="22" fill="#6b4e38" />
      <rect x="0" y="670" width="1600" height="86" fill="#3a2a20" />
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M${i * 90} 670 V756`} stroke="#2a1c14" strokeWidth="3" opacity="0.5" />
      ))}
      <path d="M0 756 H1600" stroke="#8d6a45" strokeWidth="4" />
      <path d="M80 820 H1520" stroke="#c9d4ea" strokeWidth="3" opacity="0.7" />
      <path d="M80 860 H1520" stroke="#c9d4ea" strokeWidth="3" opacity="0.45" />
      {[140, 220, 300, 980, 1080, 1180, 1320].map((x, i) => (
        <g key={x} transform={`translate(${x} ${742 + (i % 3) * 6})`}>
          <circle cx="0" cy="0" r="7" fill="#f9c5d1" />
          <circle cx="10" cy="4" r="5" fill="#f4b860" />
          <circle cx="-8" cy="5" r="4" fill="#fff" opacity="0.8" />
        </g>
      ))}
      <ellipse cx="480" cy="760" rx="180" ry="18" fill="#f4b860" opacity="0.13" />
      <ellipse cx="1040" cy="770" rx="220" ry="20" fill="#f4b860" opacity="0.1" />
    </svg>
  );
}

function DoorFace() {
  return (
    <svg className="etch" viewBox="0 0 120 240" aria-hidden="true">
      <circle cx="60" cy="78" r="22" fill="none" stroke="#e6c98a" strokeWidth="1.4" />
      <path d="M60 56a22 22 0 0 1 0 44" fill="#e6c98a" opacity="0.85" />
      <path d="M28 132h64M34 148h52M40 164h40" stroke="#e6c98a" strokeWidth="1.2" opacity="0.75" />
    </svg>
  );
}

export function MidnightStation() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return mountScrub(root, (tl) => {
      if (release.scenes.station) {
        tl.fromTo(".plate-station", { scale: 1.0, xPercent: 0 }, { scale: 1.1, xPercent: -2, duration: 0.56 }, 0);
      } else {
        tl.fromTo(".train", { xPercent: -118 }, { xPercent: 0, duration: 0.5 }, 0);
      }
      tl.fromTo(".portal", { autoAlpha: 0, scale: 0.34 }, { autoAlpha: 1, scale: 0.42, duration: 0.1 }, 0.44);
      tl.to(".portal", { scale: 2.9, duration: 0.46 }, 0.54);
      tl.to(".door-left", { xPercent: -125, duration: 0.4 }, 0.58);
      tl.to(".door-right", { xPercent: 125, duration: 0.4 }, 0.58);
    });
  }, []);

  return (
    <section
      ref={rootRef}
      className="scene scene-station"
      data-scene="02"
      data-art={release.scenes.station ? "plate" : "procedural-stand-in"}
      aria-label="Midnight Station. A lantern-lit platform as the phantom train arrives and its doors open."
    >
      <div className="stage stage-station">
        <div className="plate-station" style={{ position: "absolute", inset: 0 }}>
          {release.scenes.station ? (
            <CinematicVideoStage
              clip={cinematicClips["02-station"]}
              triggerRef={rootRef}
              objectPosition="46% 52%"
            />
          ) : (
            <Plate src={release.scenes.station} />
          )}
        </div>
        {release.scenes.station ? null : (
          <>
            <Starfield density={70} />
            <div className="moon moon-far" aria-hidden="true">
              <span className="halo" />
              <span className="disc" />
            </div>
            <StationArt />
            {LANTERNS.map((lantern, index) => (
              <span
                key={lantern.left}
                className="lantern"
                style={{ left: lantern.left, top: lantern.top, animationDelay: `${index * -0.45}s` }}
                aria-hidden="true"
              />
            ))}
            <div className="train">
              <Train />
            </div>
          </>
        )}
        <div className="mist" aria-hidden="true" />
        <div className="portal" aria-hidden="true">
          <div className="portal-interior" />
          <div className="door door-left">
            <DoorFace />
          </div>
          <div className="door door-right">
            <DoorFace />
          </div>
          <div className="portal-frame" />
        </div>
      </div>
    </section>
  );
}
