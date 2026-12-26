import {
  billow,
  ease,
  glow,
  mist,
  sora,
  stars,
  station,
  train,
  type Shot,
} from "../scenes/chapters/shared";
import { express } from "../scenes/chapters/rail";
import { traveller } from "../scenes/chapters/traveller";

// The two painted rails converge at (1252,507). Match wheel contact
// to the visible rail. Apparent size scales with distance from that point.
const nearRail = (x: number) => 509 + (1252 - x) * 0.293;

export const Chapter01Station: Shot = {
  assets: [station, train, sora],
  camera: (p, n) => [
    n ? 934 - 121 * p : 835 + 30 * p,
    459 + p * 32,
    1.015 + 0.08 * p,
    n ? 820 + 257 * p : 1000,
  ],
  paint(c, [bg, engine, girl], t, p, narrow) {
    c.drawImage(bg, 0, 0);
    billow(
      c,
      bg,
      0,
      5,
      847,
      287,
      (u) => Math.sin(0.18 * t + u * 3) * 12 - 13 * p,
      6,
    );
    stars(c, t, 48, 284);
    glow(c, 932, 221, 125 + 5 * Math.sin(t * 0.9), "#c5efff2a");
    mist(c, t + p * 6, 512, "#a8c9f92b", 10);
    billow(c, bg, 0, 416, 305, 251, (u) => Math.sin(t * 2.3 + u * 4) * 6);
    billow(c, bg, 1350, 653, 250, 247, (u) => Math.cos(t * 2.1 + u * 3) * 6);
    const axle = 858 - 365 * (0.45 * p + 0.55 * ease(p));
    express(
      c,
      engine,
      t,
      nearRail,
      axle,
      (1252 - axle) * 0.46,
      0.46,
      0.91,
      "night",
    );
    mist(c, t, 573, "#c3dafe13", -9);
    glow(c, 1445, 512, 158, "#ffbd6a26");
    const x = (narrow ? 1158 : 1186) - p * 20;
    glow(c, x - 95, 807, 149, "#ffb65845", 44);
    traveller(c, girl, t, x, 812, 449 + 16 * p);
    for (let i = 0; i < 23; i++) {
      const fx = ((i * 417) % 1580) + 17 * Math.sin(t * 0.68 + i);
      const fy = 579 + ((i * i * 29) % 293) + 19 * Math.cos(t * 0.52 + i);
      glow(
        c,
        fx,
        fy,
        9,
        "rgba(255,199,86," + (0.21 + 0.16 * Math.sin(t * 2 + i)) + ")",
      );
      glow(c, fx, fy, 2.5, "#fff2ad");
    }
  },
};
