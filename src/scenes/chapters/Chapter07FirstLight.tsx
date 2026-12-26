import { type Shot, glow, mist, ease, train, wash, billow } from "./shared";
import { express, rail } from "./rail";

const valley = rail([
  [863, 451],
  [881, 458],
  [905, 464],
  [956, 475],
  [1003, 485],
  [1052, 494],
  [1094, 505],
  [1122, 515],
  [1146, 531],
  [1156, 547],
]);

export const Chapter07FirstLight: Shot = {
  assets: ["/assets/layers/sunrise.webp", train],
  camera: (p) => [792 - 36 * p, 457, 1.085 - 0.08 * p, 962 - 56 * p],
  paint(c, [bg, engine], t, p) {
    c.drawImage(bg, 0, 0);
    billow(c, bg, 0, 513, 287, 387, (u) => Math.sin(t * 2.45 + u * 4) * 6);
    billow(c, bg, 762, 709, 838, 191, (u) => Math.sin(t * 2.07 + u * 6) * 4);
    billow(c, bg, 259, 282, 153, 164, (u) => Math.sin(t * 2.47 + u * 5) * 4);
    billow(c, bg, 345, 142, 137, 183, (u) => Math.sin(t * 1.8 + u * 4) * 2);
    const away = 1 - (1 - p) ** 1.32;
    express(
      c,
      engine,
      t,
      valley,
      975 - 91 * away,
      34 - 14 * away,
      0.048,
      0.71,
      "dawn",
    );
    mist(c, t + 7 * p, 486, "#ffefd92b", -8);
    mist(c, t + p * 6, 571, "#fff6cf30", 16, 1.2);
    for (let i = 0; i < 8; i++) {
      const x = 1616 - ((i * 51 + t * 24 + 266 * p) % 1660);
      const y =
        232 + 29 * Math.sin(i * 4) + 7 * Math.sin(t * 0.87 + i) - 62 * p;
      const f = 7 * Math.sin(5 * t + i * 3);
      c.save();
      c.translate(x, y);
      c.rotate(0.15 * Math.sin(t + i));
      c.beginPath();
      c.moveTo(-12, f);
      c.quadraticCurveTo(-5, f * 0.3 - 5, 0, 0);
      c.quadraticCurveTo(6, f * 0.3 - 6, 12, f);
      c.quadraticCurveTo(6, f * 0.3 - 3, 0, 3);
      c.quadraticCurveTo(-6, f * 0.3 - 2, -12, f);
      c.fillStyle = "#583a3378";
      c.fill();
      c.restore();
    }
    const day = ease(p * 1.34);
    wash(c, "rgba(20,34,80," + 0.51 * (1 - day) + ")");
    glow(c, 558, 642, 84, "rgba(255,192,86," + 0.74 * (1 - day) + ")");
    c.globalCompositeOperation = "screen";
    glow(c, 1070, 343, 231 + 116 * day, "rgba(255,207,118," + day * 0.4 + ")");
  },
};
