import { type Shot, billow, glow, train, mist } from "./shared";
import { rail, express } from "./rail";

// Near parapet lanterns occlude the train as it passes behind them.
const posts = new Path2D(
  [
    "M343 547 L376 523 L380 501 L394 498 L403 524 L433 550 L415 554 L412 592 L424 598 L404 616 L401 655 L367 655 L366 617 L355 607 L365 592 L363 555Z",
    "M582 410 L603 391 L609 384 L616 392 L637 410 L627 417 L626 441 L634 446 L622 457 L625 486 L597 486 L599 455 L590 448 L596 440 L594 417Z",
    "M758 368 L774 350 L794 369 L787 389 L795 394 L786 402 L785 416 L767 416 L764 395 L766 390 L766 374Z",
    "M898 354 L912 341 L928 354 L922 370 L918 385 L907 385 L905 370Z",
    "M1019 345 L1030 334 L1042 345 L1037 358 L1037 375 L1025 375Z",
    "M1110 335 L1122 326 L1132 336 L1127 358 L1116 358Z",
  ].join(" "),
);
const deck = rail([
  [275, 663],
  [375, 592],
  [472, 528],
  [570, 474],
  [668, 435],
  [770, 404],
  [877, 387],
  [1021, 368],
  [1100, 359],
  [1156, 346],
]);

export const Chapter03MemorySea: Shot = {
  assets: ["/assets/scenes/scene-04a-underwater.webp", train],
  camera: (p, n) => [
    n ? 978 - 335 * p : 860 - 136 * p,
    418 + 52 * p,
    1.06 + 0.095 * p,
    806,
  ],
  paint(c, [bg, engine], t, p) {
    c.drawImage(bg, 0, 0);
    billow(c, bg, 0, 0, 1600, 163, (u) => 9 * Math.sin(t * 1.2 + u * 11), 2);
    billow(c, bg, 6, 161, 216, 268, (u) => 5 * Math.sin(t * 0.94 + u * 5));
    billow(c, bg, 1447, 362, 153, 370, (u) => 7 * Math.cos(t + u * 4));
    // Bell contraction and a travelling lateral wave through the painted tendrils.
    for (const [x, y, w, h] of [
      [1110, 405, 414, 474],
      [187, 190, 197, 195],
      [1340, 261, 173, 166],
    ]) {
      const b = Math.sin(t * 1.85 + x);
      // Anchor the first row of the tentacles to the bell’s lower edge.
      const join = Math.ceil(h * 0.24) * 2;
      billow(
        c,
        bg,
        x,
        y + join,
        w,
        h - join,
        (u) => w * 0.021 * Math.sin(u * 5 - t * 1.85 + x),
        2,
      );
      // Expand the translucent bell against a fixed outer boundary.
      for (let row = 0; row < join; row += 2) {
        const r = (4 * b * Math.sin((row / join) * Math.PI) * w) / 400;
        const e = w * 0.115;
        c.drawImage(bg, x, y + row, e, 2, x, y + row, e - r, 2);
        c.drawImage(
          bg,
          x + e,
          y + row,
          w - 2 * e,
          2,
          x + e - r,
          y + row,
          w - 2 * e + 2 * r,
          2,
        );
        c.drawImage(
          bg,
          x + w - e,
          y + row,
          e,
          2,
          x + w - e + r,
          y + row,
          e - r,
          2,
        );
      }
      glow(
        c,
        x + w * 0.4,
        y + h * 0.28,
        w * 0.38,
        "rgba(106,255,255," + (0.09 + 0.06 * b) + ")",
      );
    }
    const axle = 828 - 413 * p;
    express(c, engine, t, deck, axle, 84 + 122 * p * p, 0.3, 0.87, "sea");
    c.save();
    c.clip(posts);
    c.drawImage(bg, 0, 0);
    c.restore();
    mist(c, t, 339, "#30b4ca28", -13, 1.5);
    c.fillStyle = "rgba(0,114,143," + (0.055 + 0.13 * (1 - p)) + ")";
    c.fillRect(0, 0, 1600, 900);
    c.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      c.save();
      c.translate(450 + i * 146, 0);
      c.rotate((3 - i) * 0.15 + Math.cos(t * 0.55 + i) * 0.061);
      glow(c, 0, 190, 52 + 22 * Math.sin(t * 0.75 + i), "#73e7fa25", 590);
      c.restore();
    }
    // Caustic highlights ripple along the sand between the bridge piers.
    c.save();
    c.clip(new Path2D("M704 817 Q820 753 1000 698 L1111 690 L995 895 H678Z"));
    c.globalAlpha = 0.17;
    billow(
      c,
      bg,
      660,
      689,
      470,
      211,
      (u) => Math.sin(t * 1.67 + u * 18) * 7,
      2,
    );
    c.restore();
    // Reuse one of the painted silver fish at multiple depths.
    for (let i = 0; i < 36; i++) {
      const school = i < 22 ? 1 : -1;
      const x =
        ((t * (school === 1 ? 69 : 39) + p * 253 + 1930 - (i % 11) * 34) %
          1930) -
        145;
      const y =
        (school === 1 ? 639 : 243) +
        Math.sin(i * 13.2) * 37 +
        Math.sin(t * 1.35 + i * 0.4) * 9;
      c.save();
      c.translate(school === 1 ? x : 1600 - x, y);
      c.scale(
        school * (0.44 + 0.062 * (i % 5)),
        0.5 + 0.06 * Math.sin(t * 6 + i),
      );
      c.rotate(0.095 * Math.sin(i + t * 4));
      c.beginPath();
      c.moveTo(-21, -6);
      c.lineTo(-11, -2);
      c.quadraticCurveTo(5, -11, 21, -3);
      c.quadraticCurveTo(10, 7, -11, 2);
      c.lineTo(-21, 6);
      c.closePath();
      c.clip();
      c.drawImage(bg, 30, 530, 43, 14, -21, -7, 43, 14);
      c.restore();
    }
    for (let i = 0; i < 47; i++) {
      const x = ((i * 381.6) % 1600) + 13 * Math.sin(i + t * 1.5);
      const y = 911 - ((i * 189.2 + t * (21 + (i % 9) * 4)) % 932);
      const r = 1 + (i % 5);
      c.beginPath();
      c.arc(x, y, r, 0, 2 * Math.PI);
      c.strokeStyle = "#adefff54";
      c.stroke();
      glow(c, x - r * 0.42, y - r * 0.45, r * 0.68, "#e7ffffcf");
    }
  },
};
