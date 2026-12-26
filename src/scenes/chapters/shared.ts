export type Context = CanvasRenderingContext2D;
export type Art = HTMLImageElement;
export type Shot = {
  assets: string[];
  // Coordinates are in the 1600 × 900 painting, even on portrait screens.
  camera: (
    p: number,
    narrow: boolean,
  ) => [centerX: number, centerY: number, zoom: number, minWidth: number];
  paint: (
    ctx: Context,
    art: Art[],
    t: number,
    p: number,
    narrow: boolean,
  ) => void;
};

export const train = "/assets/layers/express.webp";
export const sora = "/assets/layers/scene-01/sora-sprite.png";
export const station = "/assets/layers/station.webp";
export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function ease(n: number) {
  const u = clamp(n);
  return u * u * (3 - 2 * u);
}
const cache = new Map<string, Promise<Art>>();
function load(src: string) {
  let pending = cache.get(src);
  if (!pending) {
    const img = new Image();
    img.src = src;
    pending = img
      .decode()
      .then(() => img)
      .catch((err) => {
        cache.delete(src);
        throw err;
      });
    cache.set(src, pending);
  }
  return pending;
}
export function prepare(shot: Shot) {
  return Promise.all(shot.assets.map(load));
}

export function glow(
  c: Context,
  x: number,
  y: number,
  r: number,
  color: string,
  h = r,
) {
  c.save();
  c.translate(x, y);
  c.scale(1, h / r);
  const f = c.createRadialGradient(0, 0, 0, 0, 0, r);
  f.addColorStop(0, color);
  f.addColorStop(1, "transparent");
  c.fillStyle = f;
  c.fillRect(-r, -r, 2 * r, 2 * r);
  c.restore();
}

export function wash(c: Context, color: string) {
  c.fillStyle = color;
  c.fillRect(0, 0, 1600, 900);
}

// Move only an enclosed part of the painting. Displacement goes to zero at
// the four boundaries. Scan rows keep faces and architectural edges intact.
export function billow(
  c: Context,
  img: Art,
  x: number,
  y: number,
  w: number,
  h: number,
  motion: (u: number) => number,
  step = 3,
) {
  for (let i = 0; i < h; i += step) {
    const u = i / h,
      k = Math.min(step, h - i);
    const d = motion(u) * Math.sin(Math.PI * u);
    const edge = w * 0.2;
    c.drawImage(img, x, y + i, edge, k, x, y + i, edge + d, k);
    c.drawImage(
      img,
      x + edge,
      y + i,
      w - 2 * edge,
      k,
      x + edge + d,
      y + i,
      w - 2 * edge,
      k,
    );
    c.drawImage(
      img,
      x + w - edge,
      y + i,
      edge,
      k,
      x + w - edge + d,
      y + i,
      edge - d,
      k,
    );
  }
}

export function mist(
  c: Context,
  t: number,
  y: number,
  color: string,
  speed: number,
  depth = 1,
) {
  for (let i = 0; i < 8; i++) {
    const x = ((((i * 307 + t * speed) % 2450) + 2450) % 2450) - 425;
    glow(
      c,
      x,
      y + 20 * Math.sin(i * 3.4 + t * 0.22),
      (250 + 70 * Math.sin(i)) * depth,
      color,
      (28 + 9 * Math.cos(i)) * depth,
    );
  }
}

export function stars(c: Context, t: number, count: number, height: number) {
  for (let i = 0; i < count; i++) {
    const x = (i * 731.7) % 1600,
      y = (i * i * 37.7) % height;
    const k = (1 + Math.sin(t * 1.6 + i * 3.67)) * 0.5;
    glow(c, x, y, 2 + k * 2, "rgba(203,227,255," + k * 0.7 + ")");
  }
}
