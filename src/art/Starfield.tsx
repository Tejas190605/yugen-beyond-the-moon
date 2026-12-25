import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  s: number;
  p: number;
};

type StarfieldProps = {
  density?: number;
  className?: string;
};

export function Starfield({ density = 120, className }: StarfieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars: Star[] = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random() * 0.8,
      r: Math.random() * 1.15 + 0.2,
      a: 0.28 + Math.random() * 0.72,
      s: 0.45 + Math.random() * 1.1,
      p: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let running = false;

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const draw = (time: number) => {
      if (!running) return;
      const width = canvas.width;
      const height = canvas.height;
      const cssWidth = canvas.clientWidth || 1;
      const dpr = width / cssWidth;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = reduce
          ? star.a
          : star.a * (0.5 + 0.5 * Math.sin(time * 0.001 * star.s + star.p));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = "#f6f3ff";
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      running = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce && running) start();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start();
      else stop();
    });
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} className={className ?? "starfield"} aria-hidden="true" />;
}
