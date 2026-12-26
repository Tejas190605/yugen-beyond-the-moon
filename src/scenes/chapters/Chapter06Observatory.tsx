import { type Shot, billow, glow, ease, stars } from "./shared";

export const Chapter06Observatory: Shot = {
  assets: ["/assets/scenes/scene-05-observatory.webp"],
  camera: (p) => [770 + 49 * p, 446 - 23 * p, 1.01 + 0.115 * p, 1034 - 93 * p],
  paint(c, [bg], t, p) {
    c.drawImage(bg, 0, 0);
    billow(c, bg, 740, 703, 860, 196, (u) => 3 * Math.sin(u * 39 + t * 1.6), 2);
    billow(c, bg, 312, 430, 132, 147, (u) => 5 * Math.sin(u * 5 + t * 2));
    billow(c, bg, 385, 344, 186, 179, (u) => 1.6 * Math.sin(t * 1.42 + u));
    stars(c, t, 65, 441);
    // Rotate the engraved wheel inside the fixed brass casing.
    c.save();
    c.translate(954, 461);
    c.beginPath();
    c.arc(0, 0, 41, 0, Math.PI * 2);
    c.clip();
    c.rotate(t * 0.024 + p * 2.47);
    c.drawImage(bg, -954, -461);
    c.restore();
    c.globalCompositeOperation = "screen";
    const lit = ease((p - 0.48) / 0.36);
    glow(
      c,
      541,
      683,
      106 + 6 * Math.sin(t * 3),
      "rgba(255,182,76," + 0.58 * (1 - lit) + ")",
    );
    glow(
      c,
      996,
      299,
      303 + lit * 101,
      "rgba(255,234,180," + (0.09 + 0.24 * lit) + ")",
    );
    glow(c, 954, 461, 126, "rgba(255,199,104," + 0.45 * lit + ")");
    glow(c, 964, 608, 44 * lit + 1, "#ffcc89ef", 84 * lit + 1);
    glow(c, 962, 658, 114 * lit + 1, "#ffcc895a", 16);
    for (let i = 0; i < 19; i++) {
      const a = i * 2.4 + t * 0.16;
      const u = ease((p - i * 0.009) * 1.25);
      const spread = ease((u - 0.51) * 2.1);
      const x = 542 + 437 * u + Math.cos(a) * (58 * u + 386 * spread);
      const y =
        681 -
        370 * u -
        78 * Math.sin(u * Math.PI) +
        Math.sin(a) * (72 * u + 201 * spread);
      const energy = Math.sin(Math.PI * u);
      glow(
        c,
        x,
        y,
        16 + 6 * Math.sin(a),
        "rgba(255,181,86," + energy * 0.66 + ")",
      );
      glow(c, x, y, 5, "rgba(255,254,211," + energy + ")");
    }
  },
};
