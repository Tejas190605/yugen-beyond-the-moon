import { useLayoutEffect, useRef } from "react";
import { StandingSora } from "../art/Sora";
import { Starfield } from "../art/Starfield";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { Plate } from "../components/Plate";
import { release } from "../config/release";
import { mountScrub } from "../lib/gsap";

const FIREFLIES = [
  { left: "22%", bottom: "18%", delay: "0s", duration: "13s" },
  { left: "31%", bottom: "12%", delay: "-3s", duration: "11s" },
  { left: "48%", bottom: "16%", delay: "-6s", duration: "14s" },
  { left: "57%", bottom: "10%", delay: "-2s", duration: "12s" },
  { left: "68%", bottom: "20%", delay: "-8s", duration: "15s" },
  { left: "74%", bottom: "13%", delay: "-4s", duration: "10s" },
  { left: "40%", bottom: "9%", delay: "-9s", duration: "16s" },
];

function Reeds({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 420 340" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const x = 18 + i * 25;
        const h = 130 + ((i * 53) % 170);
        const lean = ((i % 5) - 2) * 12;
        return (
          <path
            key={i}
            d={`M${x} 340 C ${x + lean} ${340 - h * 0.5}, ${x + lean * 1.25} ${340 - h}, ${x + lean * 0.35} ${318 - h}`}
            stroke={i % 3 === 0 ? "#e7fff8" : "#8ef0e4"}
            strokeWidth={i % 4 === 0 ? 2.1 : 1.25}
            fill="none"
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
}

function InvitationLandscape() {
  const sleepers = Array.from({ length: 13 }, (_, i) => {
    const t = 0.16 + (i / 12) * 0.84;
    const y = 560 + (900 - 560) * t;
    const left = 860 + (210 - 860) * t;
    const right = 860 + (1500 - 860) * t;
    return { y, left, right };
  });

  return (
    <svg className="landscape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path
        className="ridge-back"
        fill="#1a2c52"
        d="M0 500 L90 470 L170 512 L280 410 L390 486 L520 348 L660 470 L790 392 L940 470 L1080 360 L1240 468 L1380 400 L1600 470 L1600 620 L0 620 Z"
      />
      <path
        fill="#10192f"
        d="M0 575 L150 528 L300 590 L470 500 L690 575 L900 488 L1120 568 L1340 516 L1600 580 L1600 900 L0 900 Z"
      />
      <path
        d="M0 575 L150 528 L300 590 L470 500 L690 575 L900 488 L1120 568 L1340 516 L1600 580"
        fill="none"
        stroke="#d5def4"
        strokeWidth="2"
        opacity="0.35"
      />
      <ellipse cx="820" cy="860" rx="980" ry="250" fill="#0c2433" />
      <ellipse cx="360" cy="800" rx="220" ry="36" fill="#145e62" opacity="0.55" />
      <ellipse cx="1180" cy="820" rx="260" ry="40" fill="#1a6d72" opacity="0.4" />
      <ellipse cx="860" cy="790" rx="340" ry="26" fill="#9fd8ff" opacity="0.12" />
      <path d="M860 548 L230 900" stroke="#c9d7ee" strokeWidth="3" fill="none" />
      <path d="M860 548 L1510 900" stroke="#c9d7ee" strokeWidth="3" fill="none" />
      <path d="M860 548 L230 900 L1510 900 Z" fill="#b9d4ff" opacity="0.08" />
      {sleepers.map((sleeper) => (
        <path
          key={sleeper.y}
          d={`M${sleeper.left} ${sleeper.y} L${sleeper.right} ${sleeper.y}`}
          stroke="#8ea0c4"
          strokeWidth="3"
          opacity="0.7"
        />
      ))}
      {Array.from({ length: 22 }, (_, i) => {
        const x = 180 + i * 58;
        const h = 36 + ((i * 17) % 48);
        return (
          <path
            key={x}
            d={`M${x} 860 C ${x + 6} ${860 - h}, ${x - 4} ${820 - h}, ${x + 2} ${800 - h}`}
            stroke="#bffff6"
            strokeWidth="1.3"
            fill="none"
            opacity="0.55"
          />
        );
      })}
    </svg>
  );
}

export function Invitation() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return mountScrub(root, (tl) => {
      if (release.scenes.invitation) {
        tl.to(".plate-invite", { scale: 1.09, yPercent: -2.5, duration: 1 }, 0);
      } else {
        tl.to(".moon", { scale: 1.08, y: -18, duration: 1 }, 0);
        tl.to(".ridge-back", { y: -28, duration: 1 }, 0);
        tl.to(".reeds-left", { xPercent: -18, duration: 1 }, 0);
        tl.to(".reeds-right", { xPercent: 18, duration: 1 }, 0);
      }
      tl.to(".invite-copy", { y: -56, opacity: 0, duration: 0.72 }, 0.2);
      tl.to(".warm-rise", { opacity: 1, duration: 0.55 }, 0.4);
    });
  }, []);

  return (
    <section
      id="invitation"
      ref={rootRef}
      className="scene scene-invite"
      data-scene="01"
      data-art={release.scenes.invitation ? "plate" : "procedural-stand-in"}
      aria-label="The Invitation. A moonlit meadow, railway tracks, and Sora waiting with a lantern."
    >
      <div className="stage stage-invite">
        <div className="plate-invite" style={{ position: "absolute", inset: 0 }}>
          {release.scenes.invitation ? (
            <CinematicVideoStage
              clip={cinematicClips["01-invitation-idle"]}
              triggerRef={rootRef}
              objectPosition="42% 50%"
              priority
            />
          ) : (
            <Plate src={release.scenes.invitation} priority />
          )}
        </div>
        {release.scenes.invitation ? null : (
          <>
            <Starfield density={130} />
            <InvitationLandscape />
            <div className="moon" aria-hidden="true">
              <span className="halo" />
              <span className="disc" />
            </div>
            <span className="cloud cloud-a" aria-hidden="true" />
            <span className="cloud cloud-b" aria-hidden="true" />
            <span className="cloud cloud-c" aria-hidden="true" />
            <StandingSora className="sora-standing" />
            <div className="reeds-left">
              <Reeds className="reeds" />
            </div>
            <div className="reeds-right">
              <Reeds className="reeds reeds-flip" />
            </div>
          </>
        )}
        <span className="shoot" aria-hidden="true" />
        {FIREFLIES.map((fly) => (
          <span
            key={fly.left}
            className="firefly"
            style={{ left: fly.left, bottom: fly.bottom, animationDelay: fly.delay, animationDuration: fly.duration }}
            aria-hidden="true"
          />
        ))}
        <div className="warm-rise" aria-hidden="true" />
        <p className="epigraph">月影 · No. 09</p>
        <div className="invite-copy">
          <p className="kicker">
            <span className="ja">{release.titleJa}</span>
            <span> · {release.subtitle}</span>
          </p>
          <h1 className="display">{release.title}</h1>
          <p className="whisper">{release.whisper}</p>
          <a className="watch-shortcut" href="#premiere">
            Watch trailer
          </a>
        </div>
      </div>
    </section>
  );
}
