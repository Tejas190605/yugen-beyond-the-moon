import { type Context, type Art, glow } from "./shared";

// Survey points on the camera-side rail, in plate pixels.
export function rail(points: number[][]) {
  return (x: number) => {
    let i = 1;
    while (i < points.length - 1 && points[i][0] < x) i++;
    const [x0, y0] = points[i - 1],
      [x1, y1] = points[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  };
}

// Rebuild only when the camera or train moves. Steam and the headlight
// continue to animate without resampling thousands of columns at rest.
let projected: Context;
let lastProjection = "";
export function express(
  c: Context,
  img: Art,
  t: number,
  track: (x: number) => number,
  axle: number,
  height: number,
  perspective: number,
  length: number,
  atmosphere: "night" | "sea" | "sky" | "dawn",
) {
  // Undo the cel's painted convergence, then project along the surveyed
  // rail. All offsets (pilot, wheels, coaches, light and stack) share depth.
  const project = (u: number) => {
    const base = 675 - 0.098 * (u - 340);
    const sourceHeight = 610 - 0.201 * (u - 340);
    const station = ((u - 340) / sourceHeight) * length;
    const scale = height / (1 + perspective * station) / sourceHeight;
    const x = axle + (u - 340) * length * scale;
    const y =
      track(Math.max(axle, x)) + 1 - Math.max(0, 340 - u) * 0.095 * scale;
    return { x, y, scale, base };
  };
  const sea = atmosphere === "sea",
    night = atmosphere === "night";
  const lamp = project(231),
    lampY = lamp.y + (161 - lamp.base) * lamp.scale;
  const stack = project(348),
    stackY = stack.y + (74 - stack.base) * stack.scale;
  c.save();
  c.beginPath();
  for (let u = 201; u < 2110; u += 25) {
    const a = project(u);
    c.lineTo(a.x, a.y - 52 * a.scale);
  }
  for (let u = 2101; u > 201; u -= 25) {
    const a = project(u);
    c.lineTo(a.x, a.y + 10 * a.scale);
  }
  c.fillStyle = "rgba(10,12,25,.56)";
  c.fill();
  if (!sea) {
    for (let i = 0; i < 32; i++) {
      const age = (t * 0.36 + i / 32) % 1;
      const x =
        stack.x +
        height * (age * age * 1.6 + 0.05 * Math.sin(i * 7 + t * 2) * age);
      const y =
        stackY -
        height * (age * 0.86 + 0.05 * Math.sin(i * 11 + age * 6) * age);
      const r = height * (0.046 + age * 0.24);
      glow(c, x, y, r, "rgba(237,239,244," + (1 - age) * 0.36 + ")");
    }
  }
  // Invert x at physical pixel boundaries. One contiguous sample per
  // destination column avoids tears and overlap along the gold pinstripes.
  const matrix = c.getTransform();
  const start = Math.floor(matrix.a * project(0).x + matrix.e);
  const end = Math.ceil(matrix.a * project(img.width).x + matrix.e);
  function source(column: number) {
    const d = (column - matrix.e) / matrix.a - axle;
    return Math.min(
      img.width,
      Math.max(
        0,
        340 +
          (610 * d) / (length * height - d * (perspective * length - 0.201)),
      ),
    );
  }
  const key = [atmosphere, axle, matrix.a, matrix.d, matrix.e, matrix.f].join(
    "/",
  );
  projected ??= document.createElement("canvas").getContext("2d")!;
  if (lastProjection !== key) {
    const layer = projected.canvas;
    if (layer.width !== c.canvas.width || layer.height !== c.canvas.height) {
      layer.width = c.canvas.width;
      layer.height = c.canvas.height;
    } else projected.clearRect(0, 0, layer.width, layer.height);
    lastProjection = key;
    let u = source(start);
    for (let col = start; col < end; col++) {
      const v = source(col + 1);
      const m = project((u + v) / 2);
      const y = matrix.f + matrix.d * (m.y - m.base * m.scale);
      projected.drawImage(
        img,
        u,
        0,
        v - u,
        img.height,
        col,
        y,
        1,
        img.height * m.scale * matrix.d,
      );
      u = v;
    }
    projected.save();
    projected.setTransform(matrix);
    // The drive wheels sit behind the connecting rod. Only the open sectors
    // above and below it receive rotating specular spokes.
    if (height > 70) {
      const rotation = 3.5 * Math.log(height);
      for (const [sx, sy, rx, ry] of [
        [631, 554, 46, 77],
        [758, 541, 43, 71],
        [869, 534, 38, 69],
      ]) {
        const m = project(sx);
        const side = project(sx + rx);
        projected.save();
        projected.translate(m.x, m.y + (sy - m.base) * m.scale);
        projected.scale(side.x - m.x, ry * m.scale);
        projected.beginPath();
        projected.rect(-1, -1, 2, 0.54);
        projected.rect(-1, 0.52, 2, 0.48);
        projected.clip();
        projected.lineWidth = 0.066;
        for (let i = 0; i < 15; i++) {
          const a = rotation + (2 * i * Math.PI) / 15;
          projected.strokeStyle = "rgba(215,206,181,.49)";
          projected.beginPath();
          projected.moveTo(0, 0);
          projected.lineTo(Math.cos(a), Math.sin(a));
          projected.stroke();
        }
        projected.restore();
      }
    }
    projected.globalCompositeOperation = "source-atop";
    projected.fillStyle = sea
      ? "rgba(6,94,121,.23)"
      : night
        ? "rgba(13,32,68,.19)"
        : atmosphere === "sky"
          ? "rgba(244,194,142,.15)"
          : "rgba(234,168,102,.32)";
    projected.fillRect(0, 0, 1600, 900);
    projected.restore();
  }
  c.save();
  c.resetTransform();
  c.drawImage(projected.canvas, 0, 0);
  c.restore();
  c.globalCompositeOperation = "screen";
  const light = night ? 0.72 : sea ? 0.4 : 0.18;
  glow(c, lamp.x, lampY, height * 0.39, "rgba(255,188,94," + light + ")");
  glow(c, lamp.x, lampY, height * 0.12, "#fff6c9");
  if (night || sea) {
    const g = c.createLinearGradient(
      lamp.x,
      lampY,
      lamp.x - height * 1.7,
      lampY,
    );
    g.addColorStop(0, "rgba(255,224,146,.22)");
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(lamp.x, lampY - height * 0.04);
    c.lineTo(lamp.x - height * 1.7, lampY - height * 0.12);
    c.lineTo(lamp.x - height * 1.7, lampY + height * 0.89);
    c.lineTo(lamp.x, lampY + height * 0.04);
    c.fill();
    glow(
      c,
      axle - height * 0.46,
      track(axle - height * 0.46),
      height * 0.5,
      "#ffd7874d",
      height * 0.065,
    );
  }
  c.restore();
}
