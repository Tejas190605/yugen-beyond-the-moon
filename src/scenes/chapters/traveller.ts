import { type Art, type Context, ease, glow } from "./shared";

// Coordinates on Sora's transparent 564 × 1087 cel. The cut passes inside
// the elbow seam. The handle pivots at the knuckles, independently of the wrist.
const arm = new Path2D(
  "M337 386 Q360 401 378 382 L540 375 L530 419 L516 433 L501 432 L494 425 L480 425 L468 469 L384 460 L335 451 Q316 430 337 386Z",
);
const lamp = new Path2D(
  "M490 426 L499 426 L506 434 L518 432 L526 417 L560 427 L560 590 H462 V467 L489 462Z",
);
const body = new Path2D(
  "M0 0 H564 V375 H382 Q339 378 335 414 Q327 449 384 456 L427 462 V600 H564 V1087 H0Z",
);

export function traveller(
  c: Context,
  img: Art,
  t: number,
  x: number,
  y: number,
  size: number,
  release?: number,
) {
  const bridge = release !== undefined;
  const p = release ?? 0;
  const lift = ease((p - 0.06) / 0.34);
  const reach = ease((p - 0.4) / 0.22);
  const drift = ease((p - 0.42) / 0.58);
  const angle = bridge
    ? 0.35 - lift * 1.09 + ease((p - 0.46) / 0.39) * 1.27
    : 0.09 + 0.018 * Math.sin(t * 1.2);
  const breath = Math.sin(t * 1.85) * 0.004;
  const scale = size / 1070;
  c.save();
  glow(c, x, y, 194 * scale, "#050819d9", 26 * scale);
  c.translate(x, y);
  c.scale(bridge ? scale : -scale, scale);
  c.scale(1, 1 + breath);
  c.translate(-246, -1070);
  c.save();
  c.clip(body);
  // Local horizontal wind weights. The face and planted boots are rigid.
  for (let j = 0; j < 1087; j += 6) {
    const hair = Math.max(0, 1 - Math.abs(j - 151) / 72);
    const scarf = Math.max(0, 1 - Math.abs(j - 325) / 95);
    const hem = Math.max(0, 1 - Math.abs(j - 731) / 125);
    const wind =
      hair * 5 * Math.sin(2.4 * t + j * 0.019) +
      scarf * 12 * Math.cos(2.8 * t + j * 0.018) +
      hem * 10 * Math.sin(t * 1.9 + j * 0.014);
    c.drawImage(img, 0, j, 200, 6, wind, j, 200 - wind, 6);
    c.drawImage(img, 200, j, 364, 6, 200, j, 364, 6);
  }
  c.restore();
  const pivotX = 351,
    pivotY = 421;
  const at = bridge && p > 0.42 ? -0.74 : angle;
  const handX = pivotX + 158 * Math.cos(at);
  const handY = pivotY + 158 * Math.sin(at);
  c.save();
  c.translate(
    handX + 98 * reach + 330 * drift + drift * Math.sin(2 * t) * 58,
    handY - 64 * reach - 1020 * drift,
  );
  c.rotate(0.055 * Math.sin(1.9 * t) + 0.13 * reach);
  c.scale(1 - drift * 0.24, 1 - drift * 0.24);
  c.translate(-509, -421);
  c.save();
  c.clip(lamp);
  c.drawImage(img, 0, 0);
  c.restore();
  c.strokeStyle = "#76512f";
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(493, 434);
  c.quadraticCurveTo(509, 403, 527, 432);
  c.stroke();
  c.globalCompositeOperation = "screen";
  glow(
    c,
    510,
    525,
    175 + 7 * Math.sin(6 * t),
    "rgba(255,176,63," + (0.56 + lift * 0.23) + ")",
  );
  glow(c, 510, 525, 56, "#ffe09bbd");
  c.restore();
  c.translate(pivotX, pivotY);
  c.rotate(angle);
  c.translate(-pivotX, -pivotY);
  c.clip(arm);
  c.drawImage(img, 0, 0);
  c.restore();
}
