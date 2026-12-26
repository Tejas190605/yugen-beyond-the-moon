import { useEffect, useLayoutEffect, useRef } from "react";
import { CinematicVideoStage } from "../components/CinematicVideoStage";
import { cinematicClips } from "../config/cinematic";
import { mountScrub } from "../lib/gsap";

function AmbientCanvas({ mode }: { mode: "bubbles" | "petals" | "clouds" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let active = true;

    const resize = () => {
      canvas.width = canvas.clientWidth || window.innerWidth;
      canvas.height = canvas.clientHeight || window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = mode === "petals" ? 36 : mode === "bubbles" ? 32 : 18;
    const parts = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: mode === "petals" ? 3 + Math.random() * 5 : mode === "bubbles" ? 2 + Math.random() * 6 : 60 + Math.random() * 110,
      vx: mode === "petals" ? -0.5 - Math.random() * 0.9 : mode === "clouds" ? 0.25 + Math.random() * 0.35 : (Math.random() - 0.5) * 0.35,
      vy: mode === "petals" ? 0.55 + Math.random() * 0.95 : mode === "bubbles" ? -0.55 - Math.random() * 0.95 : (Math.random() - 0.5) * 0.08,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      a: mode === "clouds" ? 0.06 + Math.random() * 0.07 : 0.32 + Math.random() * 0.45,
    }));

    const io = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const tick = () => {
      if (active) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        for (const p of parts) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;

          if (mode === "bubbles") {
            if (p.y < -20) { p.y = h + 16; p.x = Math.random() * w; }
            ctx.strokeStyle = `rgba(174, 248, 255, ${p.a})`;
            ctx.fillStyle = `rgba(126, 249, 255, ${p.a * 0.18})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (mode === "petals") {
            if (p.y > h + 20) { p.y = -18; p.x = Math.random() * w * 1.15; }
            if (p.x < -20) p.x = w + 18;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = `rgba(252, 206, 218, ${p.a})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            if (p.x - p.r > w) p.x = -p.r;
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
            g.addColorStop(0, `rgba(255, 242, 218, ${p.a})`);
            g.addColorStop(1, "rgba(255, 242, 218, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  return <canvas ref={ref} className="world-canvas" aria-hidden="true" />;
}

export function WorldsBetween() {
  const seaRef = useRef<HTMLElement>(null);
  const sakuraRef = useRef<HTMLElement>(null);
  const islandsRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const cleanups: (() => void)[] = [];
    if (seaRef.current) {
      cleanups.push(
        mountScrub(seaRef.current, (tl) => {
          tl.fromTo(".plate-sea", { scale: 1.0, yPercent: 0 }, { scale: 1.09, yPercent: -2.5, duration: 1 }, 0);
          tl.fromTo(".sea-copy", { y: 18 }, { y: 0, duration: 0.6 }, 0);
        })
      );
    }
    if (sakuraRef.current) {
      cleanups.push(
        mountScrub(sakuraRef.current, (tl) => {
          tl.fromTo(".plate-sakura", { scale: 1.03, xPercent: 0 }, { scale: 1.1, xPercent: -2, duration: 1 }, 0);
          tl.fromTo(".sakura-copy", { y: 18 }, { y: 0, duration: 0.6 }, 0);
        })
      );
    }
    if (islandsRef.current) {
      cleanups.push(
        mountScrub(islandsRef.current, (tl) => {
          tl.fromTo(".plate-islands", { scale: 1.05, xPercent: 1.5 }, { scale: 1.11, xPercent: -2, duration: 1 }, 0);
          tl.fromTo(".islands-copy", { y: 18 }, { y: 0, duration: 0.6 }, 0);
        })
      );
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      {/* 04A — The Underwater Memory Sea */}
      <section
        ref={seaRef}
        className="scene scene-world scene-sea"
        data-scene="04a"
        aria-label="The Underwater Memory Sea"
      >
        <div className="stage">
          <div className="world-plate plate-sea">
            <CinematicVideoStage
              clip={cinematicClips["04-underwater"]}
              triggerRef={seaRef}
              objectPosition="54% 48%"
            />
          </div>
          <div className="world-wash world-wash--sea" aria-hidden="true" />
          <AmbientCanvas mode="bubbles" />
          <div className="world-copy sea-copy">
            <p className="world-tag">04A · Memory Sea</p>
            <p className="world-line">Beneath the tide, forgotten rails remember every voice that passed.</p>
          </div>
        </div>
      </section>

      {/* 04B — The Garden of Forgotten Wishes */}
      <section
        ref={sakuraRef}
        className="scene scene-world scene-sakura"
        data-scene="04b"
        aria-label="The Garden of Forgotten Wishes"
      >
        <div className="stage">
          <div className="world-plate plate-sakura">
            <CinematicVideoStage
              clip={cinematicClips["05-sakura"]}
              triggerRef={sakuraRef}
              objectPosition="52% 48%"
            />
          </div>
          <div className="world-wash world-wash--sakura" aria-hidden="true" />
          <AmbientCanvas mode="petals" />
          <div className="world-copy sakura-copy">
            <p className="world-tag">04B · Forgotten Wishes</p>
            <p className="world-line">Every wish left unsaid drifted down like evening blossom.</p>
          </div>
        </div>
      </section>

      {/* 04C — The Islands Above the Sky */}
      <section
        ref={islandsRef}
        className="scene scene-world scene-islands"
        data-scene="04c"
        aria-label="The Islands Above the Sky"
      >
        <div className="stage">
          <div className="world-plate plate-islands">
            <CinematicVideoStage
              clip={cinematicClips["06-islands"]}
              triggerRef={islandsRef}
              objectPosition="52% 50%"
            />
          </div>
          <div className="world-wash world-wash--islands" aria-hidden="true" />
          <AmbientCanvas mode="clouds" />
          <div className="world-copy islands-copy">
            <p className="world-tag">04C · Above the Sky</p>
            <p className="world-line">Above the clouds, even gravity forgets to hold a promise.</p>
          </div>
        </div>
      </section>
    </>
  );
}
