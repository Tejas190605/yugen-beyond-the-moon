import { type Shot, train, mist, billow, glow } from "./shared";
import { rail, express } from "./rail";

const viaduct = rail([
  [330, 598],
  [470, 566],
  [634, 531],
  [827, 488],
  [990, 451],
  [1090, 429],
  [1170, 405],
  [1218, 390],
  [1250, 374],
]);
export const Chapter05Clouds: Shot = {
  assets: ["/assets/layers/islands.webp", train],
  camera: (p, n) => [
    n ? 1050 - 377 * p : 917 - 117 * p,
    434 + 16 * p,
    1.26 - 0.25 * p,
    729 + 155 * p,
  ],
  paint(c, [bg, engine], t, p) {
    c.drawImage(bg, 0, 0);
    billow(
      c,
      bg,
      554,
      0,
      658,
      267,
      (u) => 8 * Math.sin(t * 0.27 + u * 2) - 29 * p,
      5,
    );
    billow(
      c,
      bg,
      706,
      306,
      215,
      128,
      (u) => 12 * Math.cos(t * 0.21 + u) - 22 * p,
      4,
    );
    mist(c, t + p * 6, 372, "#fff4df47", 9);
    const axle = 936 - 489 * p;
    for (const [x, y, w, h] of [
      [485, 663, 56, 237],
      [482, 313, 49, 202],
      [395, 313, 49, 117],
      [1237, 445, 41, 119],
    ]) {
      billow(c, bg, x, y, w, h, (u) => Math.sin(t * 4 - u * 19) * 0.85, 2);
      glow(c, x + w * 0.5, y + h, w, "#ffffefa1");
    }
    express(c, engine, t, viaduct, axle, 86 + 89 * p, 0.215, 1.02, "sky");
    mist(c, t + p * 7, 687, "#fff3df4c", -15, 1.4);
    mist(c, t + p * 9, 852, "#fff6ec5c", -25, 1.7);
  },
};
