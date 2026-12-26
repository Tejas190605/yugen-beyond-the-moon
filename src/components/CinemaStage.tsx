import { memo, useEffect, useRef } from "react";
import { sequenceRanges } from "../config/filmSequences";
import { Chapter02Carriage } from "../scenes/chapters/Chapter02Carriage";
import { Chapter03MemorySea } from "../scenes/chapters/Chapter03MemorySea";
import { Chapter04Bridge } from "../scenes/chapters/Chapter04Bridge";
import { Chapter05Clouds } from "../scenes/chapters/Chapter05Clouds";
import { Chapter06Observatory } from "../scenes/chapters/Chapter06Observatory";
import { Chapter07FirstLight } from "../scenes/chapters/Chapter07FirstLight";
import {
  clamp,
  ease,
  prepare,
  type Context,
  type Art,
  type Shot,
} from "../scenes/chapters/shared";
import { Chapter01Station } from "./Scene01Pixi";

const shots = [
  Chapter01Station,
  Chapter02Carriage,
  Chapter03MemorySea,
  Chapter04Bridge,
  Chapter05Clouds,
  Chapter06Observatory,
  Chapter07FirstLight,
];

function render(c: Context, shot: Shot, art: Art[], time: number, p: number) {
  const { width: w, height: h } = c.canvas;
  const narrow = w / h < 1.15;
  const [cx, cy, zoom, minWidth] = shot.camera(p, narrow);
  const scale = Math.min(
    h / 673,
    Math.max(
      (w / 1600) * Math.min(zoom, 1.14),
      Math.min((h / 900) * zoom, w / minWidth),
    ),
  );
  const width = 1600 * scale,
    height = 900 * scale;
  const x =
    width < w
      ? (w - width) / 2
      : Math.min(0, Math.max(w - width, w / 2 - cx * scale));
  const margin = Math.max(0, (h - height) / 2);
  const y = margin || Math.min(0, Math.max(h - height, h / 2 - cy * scale));
  c.save();
  if (margin || x > 0) {
    c.fillStyle = "#080f21";
    c.fillRect(0, 0, w, h);
  }
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.beginPath();
  c.rect(0, 0, 1600, 900);
  c.clip();
  shot.paint(c, art, time, p, narrow);
  c.restore();
  if (margin) {
    const g = c.createLinearGradient(0, 0, 0, h);
    const edge = margin / h;
    const fade = Math.min(0.1, (height / h) * 0.13);
    const palette = [
      "#112d51",
      "#402836",
      "#064254",
      "#442d50",
      "#493e51",
      "#1a2441",
      "#613f43",
    ][shots.indexOf(shot)];
    g.addColorStop(0, "#080f21");
    g.addColorStop(edge, palette);
    g.addColorStop(edge + fade, "transparent");
    g.addColorStop(1 - edge - fade, "transparent");
    g.addColorStop(1 - edge, palette);
    g.addColorStop(1, "#080f21");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 178; i++) {
      const sy = (i * i * 0.03781) % 1;
      if (sy < edge || sy > 1 - edge) {
        c.fillStyle = "rgba(217,221,250," + (0.21 + 0.12 * Math.sin(i)) + ")";
        c.fillRect(w * ((i * 0.6241) % 1), h * sy, 1.1, 1.1);
      }
    }
  }
  c.restore();
}

type Props = {
  progressRef: React.MutableRefObject<number>;
  backdropDimRef: React.MutableRefObject<number>;
  onPresent: (chapter: number, progress: number) => void;
  onFailure: (failed: boolean) => void;
};

export const CinemaStage = memo(function CinemaStage({
  progressRef,
  backdropDimRef,
  onPresent,
  onFailure,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const screen = canvas.current!;
    const output = screen.getContext("2d", { alpha: false });
    if (!output) {
      onFailure(true);
      return;
    }
    const frame = document
      .createElement("canvas")
      .getContext("2d", { alpha: false })!;
    const old = document
      .createElement("canvas")
      .getContext("2d", { alpha: false })!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false,
      raf = 0,
      active = -1,
      lastP = -1,
      lastDim = -1,
      cut = -Infinity,
      lastTime = 0;
    let dirty = true,
      failed = false,
      clock = 0,
      published = -1;
    const ready: Art[][] = [];
    const errors = new Set<number>();
    const preload = (i: number, retry = true) => {
      prepare(shots[i])
        .then((images) => {
          if (!disposed) ready[i] = images;
        })
        .catch(() => {
          if (!disposed) {
            if (retry) preload(i, false);
            else errors.add(i);
          }
        });
    };
    const current = () =>
      sequenceRanges.findIndex((r) => progressRef.current <= r.end);
    const first = Math.max(0, current());
    preload(first);
    shots.forEach((_, i) => {
      if (i !== first) preload(i);
    });
    const invalidate = () => {
      dirty = true;
    };
    const observer = new ResizeObserver(invalidate);
    observer.observe(screen);
    reduce.addEventListener("change", invalidate);
    screen.addEventListener("contextrestored", invalidate);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const target = current();
      const dim = backdropDimRef.current;
      if (dim !== lastDim) {
        veil.current!.style.opacity = String(dim * 0.89);
        lastDim = dim;
      }
      if (failed !== errors.has(target)) {
        failed = !failed;
        onFailure(failed);
      }
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      if (!ready[target]) {
        if (cut !== -Infinity) {
          output.drawImage(frame.canvas, 0, 0);
          cut = -Infinity;
          onPresent(active, lastP);
          published = lastP;
        }
        return;
      }
      const p = progressRef.current;
      const change = active !== target;
      const still = reduce.matches || dim >= 1;
      if (!dirty && !change && p === lastP && still && cut === -Infinity)
        return;
      if (!still) clock += dt / 1000;
      if (dirty) {
        const w = screen.clientWidth,
          h = screen.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(2600000 / (w * h)));
        frame.canvas.width = Math.round(w * dpr);
        frame.canvas.height = Math.round(h * dpr);
        dirty = false;
        cut = -Infinity;
      }
      const range = sequenceRanges[target];
      const local = clamp((p - range.start) / range.span);
      render(
        frame,
        shots[target],
        ready[target],
        reduce.matches ? 0 : clock,
        reduce.matches ? 0.5 : local,
      );
      // Only publish finished frames. A short time-based dissolve ends even
      // when parked at a boundary. Distant seeks cut straight to the target.
      if (change) {
        cut = -Infinity;
        if (
          active >= 0 &&
          Math.abs(target - active) === 1 &&
          !still &&
          Math.abs(p - lastP) < 0.014
        ) {
          old.canvas.width = screen.width;
          old.canvas.height = screen.height;
          old.drawImage(screen, 0, 0);
          cut = now;
        }
      }
      if (
        screen.width !== frame.canvas.width ||
        screen.height !== frame.canvas.height
      ) {
        screen.width = frame.canvas.width;
        screen.height = frame.canvas.height;
      }
      output.drawImage(frame.canvas, 0, 0);
      const blend = still ? 1 : ease((now - cut) / 240);
      if (blend < 1) {
        output.globalAlpha = 1 - blend;
        output.drawImage(old.canvas, 0, 0, screen.width, screen.height);
        output.globalAlpha = 1;
      } else cut = -Infinity;
      if (blend >= 0.5 && published !== p) {
        screen.dataset.chapter = String(target + 1);
        onPresent(target, p);
        published = p;
      }
      active = target;
      lastP = p;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      reduce.removeEventListener("change", invalidate);
      screen.removeEventListener("contextrestored", invalidate);
    };
  }, [progressRef, backdropDimRef, onPresent, onFailure]);
  return (
    <div className="cinema-stage" aria-hidden="true">
      <canvas ref={canvas} className="chapter-canvas" />
      <div className="cinema-release-veil" ref={veil} />
    </div>
  );
});
