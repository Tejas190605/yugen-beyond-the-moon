import {
  type Shot,
  type Context,
  type Art,
  glow,
  station,
  ease,
  billow,
} from "./shared";

const glass = new Path2D(
  "M585 456 V334 Q585 314 602 310 L653 293 V459 Z " +
    "M723 466 V296 Q723 269 741 264 L871 217 Q886 213 886 239 V268 Q791 248 779 354 L755 386 L770 385 L767 403 L785 434 L769 457 L764 467 Z " +
    "M1035 526 V204 Q1035 162 1073 149 L1447 16 Q1511 -3 1511 74 V608 Q1508 681 1447 671 L1247 637 V584 L1226 564 V509 L1197 487 L1163 509 V565 L1141 584 V616 L1078 604 Q1035 596 1035 526Z",
);
const reflection = new Path2D(
  "M1064 591 L1069 491 L1091 452 L1085 402 Q1081 281 1158 290 Q1243 293 1228 400 L1233 449 L1209 449 L1220 487 L1247 516 L1244 568 L1226 559 L1225 509 L1196 489 L1162 506 L1163 567 L1140 585 V616Z",
);
function blink(
  c: Context,
  x: number,
  y: number,
  w: number,
  color: string,
  t: number,
) {
  const amount = ease((0.14 - Math.abs((t % 4.9) - 2.7)) / 0.095);
  if (!amount) return;
  c.save();
  c.globalAlpha *= amount;
  c.translate(x, y);
  c.scale(w / 27, 1);
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(0, 0, 14, 11.8, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(-13, 0);
  c.quadraticCurveTo(-2, 9, 11, 2);
  c.quadraticCurveTo(1, 13, -14, -2);
  c.fillStyle = "#39282b";
  c.fill();
  c.restore();
}

// Cut silhouettes from the painted ridge once, leaving the sky transparent.
let distant: HTMLCanvasElement, near: HTMLCanvasElement;
function cutout(
  hills: Art,
  w: number,
  h: number,
  top: number,
  outline: string,
) {
  const tile = document.createElement("canvas");
  tile.width = w;
  tile.height = h;
  const brush = tile.getContext("2d")!;
  brush.clip(new Path2D(outline));
  brush.drawImage(hills, 0, -top);
  return tile;
}

function landscape(c: Context, hills: Art, t: number, p: number) {
  c.save();
  c.clip(glass);
  distant ??= cutout(
    hills,
    790,
    270,
    300,
    "M0 34 L140 11 L215 45 L260 54 L300 58 Q357 33 411 51 Q495 11 547 30 L641 72 Q689 53 790 104 V270 H0Z",
  );
  near ??= cutout(
    hills,
    180,
    98,
    382,
    "M0 29 L25 16 L37 26 L45 18 L50 26 L60 12 L65 15 L69 2 L82 19 L85 30 L91 26 L95 31 L100 26 L116 53 L127 42 L133 43 L143 17 L156 41 L162 35 L180 65 V98 H0Z",
  );
  // Alternate reflected copies at tile edges to avoid a cut on loop.
  for (let i = 0; i < 4; i++) {
    const x = 430 + i * 760 - ((t * 14 + p * 212) % 1520);
    c.save();
    c.translate(x + (i % 2 ? 760 : 0), 0);
    c.scale(i % 2 ? -1 : 1, 1);
    c.globalAlpha = 0.72;
    c.drawImage(distant, 0, 320, 760, 363);
    c.restore();
  }
  const shade = c.createLinearGradient(0, 405, 0, 641);
  shade.addColorStop(0, "transparent");
  shade.addColorStop(1, "#08182b");
  c.fillStyle = shade;
  c.fillRect(515, 405, 1020, 300);
  for (let i = 0; i < 10; i++) {
    const x = 1650 - ((t * 108 + p * 760 + i * 136) % 1360);
    const h = 223 + 44 * Math.sin(i * 7);
    c.drawImage(near, x, 681 - h, 243, h);
  }
  c.fillStyle = "#0b1525d6";
  for (let i = 0; i < 3; i++) {
    const x = 1690 - ((t * 305 + p * 1870 + i * 500) % 1500);
    c.fillRect(x, 213, 11, 460);
    c.fillRect(x - 35, 242, 81, 7);
    for (let j = 0; j < 3; j++) c.fillRect(x - 29 + j * 30, 233, 6, 11);
    c.strokeStyle = "#0c2035";
    c.beginPath();
    c.moveTo(x, 242);
    c.quadraticCurveTo(x + 250, 286, x + 500, 242);
    c.stroke();
  }
  c.restore();
}

export const Chapter02Carriage: Shot = {
  assets: ["/assets/scenes/scene-03-carriage.webp", station],
  camera: (p, n) => [
    n ? 1010 + 42 * p : 840 + 155 * p,
    451,
    1.02 + p * 0.14,
    742,
  ],
  paint(c, [bg, hills], t, p) {
    c.translate(0, 0.67 * Math.sin(t * 6.5) + 0.26 * Math.sin(t * 13));
    c.drawImage(bg, 0, 0);
    landscape(c, hills, t, p);
    c.save();
    c.clip(glass);
    c.globalAlpha = 0.25;
    c.drawImage(bg, 0, 0);
    c.clip(reflection);
    c.globalAlpha = 0.67;
    c.drawImage(bg, 0, 0);
    blink(c, 1152, 380, 21, "#79777b", t);
    blink(c, 1195, 381, 20, "#79777b", t);
    c.restore();
    const breath = 2 * Math.sin(t * 1.74);
    c.save();
    c.translate(0, breath);
    c.clip(
      new Path2D(
        "M733 652 L740 489 L770 463 L790 427 L769 407 L775 357 Q777 259 859 265 Q960 270 947 368 L935 444 L916 454 L943 483 L978 653Z",
      ),
    );
    c.drawImage(bg, 0, 0);
    billow(c, bg, 752, 324, 68, 120, (u) => 1.2 * Math.sin(u * 5 + t * 2.4));
    billow(c, bg, 899, 514, 64, 136, (u) => 1.25 * Math.cos(u * 4 + t * 1.9));
    blink(c, 871, 373, 28, "#f6d5b7", t);
    blink(c, 917, 374, 18, "#f7d7b7", t);
    c.restore();
    c.globalCompositeOperation = "screen";
    const sweep = ((t * 102 + p * 941) % 2450) - 450;
    const shine = c.createLinearGradient(sweep, 0, sweep + 292, 110);
    shine.addColorStop(0, "transparent");
    shine.addColorStop(0.55, "#a0d9ff1c");
    shine.addColorStop(1, "transparent");
    c.fillStyle = shine;
    c.fillRect(0, 0, 1600, 900);
    glow(
      c,
      1194,
      652,
      146 + 8 * Math.sin(5 * t) + 4 * Math.sin(13 * t),
      "#ffb44764",
    );
    glow(c, 371, 78, 175, "#ffdc904a");
    for (let i = 0; i < 29; i++)
      glow(
        c,
        ((i * 173) % 1600) + 16 * Math.sin(i + t),
        900 - ((i * 243.1 + t * 9) % 900),
        3,
        "#f9cc7f88",
      );
  },
};
