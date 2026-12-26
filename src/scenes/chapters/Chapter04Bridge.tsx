import { type Shot, billow, ease, glow, sora } from "./shared";
import { traveller } from "./traveller";

const railing = new Path2D(
  "M726 528 Q880 495 1045 520 V529 Q880 503 726 537Z M727 551 Q880 520 1045 544 V552 Q880 529 727 560Z M784 521 H797 V565 H784Z M891 513 H905 V568 H891Z M727 595 Q871 554 1045 574 V651 H727Z",
);

export const Chapter04Bridge: Shot = {
  assets: ["/assets/layers/bridge.webp", sora],
  camera: (p) => [
    875 + 50 * p,
    467 - 143 * ease((p - 0.4) * 1.8),
    1.07 + 0.31 * Math.sin(Math.PI * p),
    703 - 158 * Math.sin(Math.PI * p),
  ],
  paint(c, [bg, girl], t, p) {
    c.drawImage(bg, 0, 0);
    billow(
      c,
      bg,
      888,
      731,
      272,
      169,
      (u) => Math.sin(u * 38 + t * 2.35) * 2,
      2,
    );
    for (const [x, y] of [
      [848, 779],
      [1231, 844],
      [1175, 740],
      [1318, 792],
    ]) {
      glow(c, x, y - 24, 48 + 4 * Math.cos(t * 3 + x), "#ffc56d52");
      const r = (t * 0.37 + x) % 1;
      c.beginPath();
      c.ellipse(x, y, 21 + 46 * r, 6 + 11 * r, 0, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,219,174," + 0.5 * (1 - r) + ")";
      c.stroke();
    }
    traveller(c, girl, t, 858, 565, 202, p);
    c.save();
    c.clip(railing);
    c.drawImage(bg, 0, 0);
    c.restore();
    glow(
      c,
      922 + 82 * p,
      795,
      86,
      "rgba(255,190,116," + 0.26 * (1 - p) + ")",
      21,
    );
    for (let i = 0; i < 47; i++) {
      const z = ((i % 6) + 2) * 0.13;
      const x = 1640 - ((i * 227 + t * 47 * z + p * 205 * z) % 1690);
      const y = ((i * 87 + t * (19 + 31 * z) + p * 165 * z) % 968) - 36;
      c.save();
      c.translate(x + 31 * Math.sin(i + t * 0.83), y);
      c.rotate(i + t * 1.14);
      c.scale(z, z * Math.cos(t * 2.37 + i));
      c.fillStyle = i % 3 ? "#ffdcecc9" : "#ffb0d4d4";
      c.fill(new Path2D("M-10 0 Q-4 -8 9 -3 L7 0 L10 2 Q0 9 -10 0"));
      c.restore();
    }
  },
};
