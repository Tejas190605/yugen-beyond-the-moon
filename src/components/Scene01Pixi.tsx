import { memo, useEffect, useRef } from "react";
import {
  Application,
  Assets,
  Container,
  Graphics,
  MeshPlane,
  Sprite,
  Texture,
} from "pixi.js";

type Scene01PixiProps = {
  /** Normalized scroll progress within Scene 01 [0..1]. */
  localProgressRef: React.MutableRefObject<number>;
  /** Fires once when WebGL scene & textures are ready. */
  onReady?: () => void;
};

type Puff = {
  sprite: Sprite;
  age: number;
  life: number;
  vx: number;
  vy: number;
  baseScale: number;
};

type Firefly = {
  gfx: Graphics;
  x: number;
  y: number;
  phase: number;
  speed: number;
  drift: number;
};

function createRadialTexture(
  size: number,
  stops: Array<[number, string]>,
): Texture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return Texture.from(c);
}

/**
 * Real-time 2.5D animated PixiJS/WebGL opening scene (Scene 01: The Last Train).
 *
 * Stability guarantees:
 * - Wrapped in `React.memo` and stores `onReady` in a ref so scrolling or parent
 *   state updates can NEVER destroy, recreate, or flicker the WebGL canvas.
 * - Uses `backgroundAlpha: 0` and only fades in once all textures are decoded.
 * - Instead of pasting a mismatched broadside train sprite onto receding rails,
 *   the approaching phantom train appears naturally as a warm crescent headlamp,
 *   volumetric beam, steel-rail light reflection, and drifting steam rising from
 *   the distant valley bend — matching the exact perspective of the track.
 */
export const Scene01Pixi = memo(function Scene01Pixi({
  localProgressRef,
  onReady,
}: Scene01PixiProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let app: Application | null = null;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const boot = async () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const pixi = new Application();
      await pixi.init({
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        resizeTo: host,
      });

      if (disposed) {
        pixi.destroy(true);
        return;
      }

      app = pixi;
      pixi.canvas.style.width = "100%";
      pixi.canvas.style.height = "100%";
      pixi.canvas.style.display = "block";
      pixi.canvas.style.opacity = "0";
      pixi.canvas.style.transition = "opacity 0.35s ease";
      host.innerHTML = "";
      host.appendChild(pixi.canvas);

      const [bgTex, locoTex, coachTex, soraTex] = await Promise.all([
        Assets.load<Texture>("/assets/layers/scene-01/bg-plate-clean.webp"),
        Assets.load<Texture>("/assets/layers/scene-01/locomotive.png"),
        Assets.load<Texture>("/assets/layers/scene-01/carriage.png"),
        Assets.load<Texture>("/assets/layers/scene-01/sora-sprite.png"),
      ]);

      if (disposed) {
        pixi.destroy(true);
        return;
      }

      const mistTex = createRadialTexture(256, [
        [0, "rgba(182, 204, 232, 0.22)"],
        [0.45, "rgba(130, 158, 200, 0.09)"],
        [1, "rgba(130, 158, 200, 0)"],
      ]);
      const steamTex = createRadialTexture(128, [
        [0, "rgba(232, 240, 255, 0.32)"],
        [0.5, "rgba(188, 208, 236, 0.12)"],
        [1, "rgba(188, 208, 236, 0)"],
      ]);
      const lanternTex = createRadialTexture(256, [
        [0, "rgba(255, 224, 150, 0.90)"],
        [0.25, "rgba(244, 178, 86, 0.44)"],
        [0.65, "rgba(244, 160, 64, 0.10)"],
        [1, "rgba(244, 160, 64, 0)"],
      ]);
      const groundGlowTex = createRadialTexture(256, [
        [0, "rgba(255, 198, 108, 0.34)"],
        [0.5, "rgba(244, 168, 74, 0.11)"],
        [1, "rgba(244, 168, 74, 0)"],
      ]);
      const beamTex = createRadialTexture(256, [
        [0, "rgba(255, 240, 190, 0.58)"],
        [0.4, "rgba(255, 214, 130, 0.18)"],
        [1, "rgba(255, 214, 130, 0)"],
      ]);

      const STAGE_W = 1600;
      const STAGE_H = 900;
      const RAIL_IMG_W = 1344;
      const RAIL_IMG_H = 756;

      const world = new Container();
      pixi.stage.addChild(world);

      // ---- Layer 0: Clean high-res background plate + track-locked light FX ----
      const bgContainer = new Container();
      bgContainer.position.set(STAGE_W * 0.5, STAGE_H * 0.5);
      const bgBaseScale = Math.max(STAGE_W / bgTex.width, STAGE_H / bgTex.height) * 1.06;
      bgContainer.scale.set(bgBaseScale);

      const bgSprite = new Sprite(bgTex);
      bgSprite.anchor.set(0.5);
      bgContainer.addChild(bgSprite);

      const toRailLocal = (px: number, py: number) => ({
        x: px - RAIL_IMG_W * 0.5,
        y: py - RAIL_IMG_H * 0.5,
      });

      // Warm rural station window flicker
      const stLocal = toRailLocal(1038, 392);
      const stationGlow = new Sprite(lanternTex);
      stationGlow.anchor.set(0.5);
      stationGlow.position.set(stLocal.x, stLocal.y);
      stationGlow.scale.set(0.72);
      stationGlow.alpha = 0.36;
      stationGlow.blendMode = "add";
      bgContainer.addChild(stationGlow);

      // ---- Restored visible locomotive + carriage gliding straight into the station ----
      const trainGroup = new Container();
      const coachShadow = new Graphics();
      coachShadow.ellipse(0, 0, 120, 14).fill({ color: 0x050914, alpha: 0.52 });
      trainGroup.addChild(coachShadow);

      const locoShadow = new Graphics();
      locoShadow.ellipse(0, 0, 155, 18).fill({ color: 0x050914, alpha: 0.58 });
      trainGroup.addChild(locoShadow);

      const coachSprite = new Sprite(coachTex);
      coachSprite.anchor.set(0.5, 0.9);
      coachSprite.tint = 0xc9d7ee;
      trainGroup.addChild(coachSprite);

      const locoSprite = new Sprite(locoTex);
      locoSprite.anchor.set(0.5, 0.89);
      locoSprite.tint = 0xcfdbf0;
      trainGroup.addChild(locoSprite);

      const headlampHalo = new Sprite(lanternTex);
      headlampHalo.anchor.set(0.5);
      headlampHalo.blendMode = "add";
      trainGroup.addChild(headlampHalo);

      const railReflect = new Sprite(beamTex);
      railReflect.anchor.set(0.92, 0.5);
      railReflect.blendMode = "add";
      trainGroup.addChild(railReflect);

      bgContainer.addChild(trainGroup);

      // Rising pale steam plume drifting above the distant railway bend
      const steamLayer = new Container();
      bgContainer.addChild(steamLayer);
      const puffs: Puff[] = [];
      for (let i = 0; i < 12; i++) {
        const s = new Sprite(steamTex);
        s.anchor.set(0.5);
        s.alpha = 0;
        steamLayer.addChild(s);
        puffs.push({
          sprite: s,
          age: (i / 12) * 4.2,
          life: 3.8 + Math.random() * 1.1,
          vx: -8 - Math.random() * 8,
          vy: -(16 + Math.random() * 12),
          baseScale: 0.22 + Math.random() * 0.22,
        });
      }

      world.addChild(bgContainer);

      // ---- Layer 1: Independent drifting sky clouds & twinkling stars ----
      const skyFx = new Container();
      const stars: Array<{ g: Graphics; phase: number; speed: number; a: number }> = [];
      for (let i = 0; i < 24; i++) {
        const g = new Graphics();
        g.circle(0, 0, 1 + Math.random() * 1.6).fill(0xf2f5ff);
        g.position.set(Math.random() * STAGE_W, Math.random() * STAGE_H * 0.34);
        skyFx.addChild(g);
        stars.push({
          g,
          phase: Math.random() * Math.PI * 2,
          speed: 1.2 + Math.random() * 2.1,
          a: 0.22 + Math.random() * 0.55,
        });
      }
      const clouds: Array<{ s: Sprite; vx: number; baseX: number }> = [];
      for (let i = 0; i < 4; i++) {
        const s = new Sprite(mistTex);
        s.anchor.set(0.5);
        s.scale.set(2.3 + Math.random() * 1.5, 0.48 + Math.random() * 0.2);
        s.alpha = 0.18 + Math.random() * 0.12;
        const bx = i * 480 + 120;
        s.position.set(bx, 90 + Math.random() * 150);
        skyFx.addChild(s);
        clouds.push({ s, vx: 5 + Math.random() * 6, baseX: bx });
      }
      world.addChild(skyFx);

      // ---- Layer 2: Drifting valley mist ribbons ----
      const mistLayer = new Container();
      const mists: Array<{ s: Sprite; speed: number; offset: number; y: number }> = [];
      for (let i = 0; i < 4; i++) {
        const s = new Sprite(mistTex);
        s.anchor.set(0.5);
        s.scale.set(2.1 + Math.random() * 1.1, 0.38 + Math.random() * 0.15);
        s.alpha = 0.22 + Math.random() * 0.14;
        const y = STAGE_H * (0.56 + (i % 2) * 0.06);
        s.position.set(i * 460, y);
        mistLayer.addChild(s);
        mists.push({ s, speed: 10 + i * 3.5, offset: i * 460, y });
      }
      world.addChild(mistLayer);

      // ---- Layer 3: Sora (MeshPlane with real-time vertex animation) ----
      const soraLayer = new Container();
      const shadow = new Graphics();
      shadow.ellipse(0, 0, 92, 16).fill({ color: 0x050914, alpha: 0.52 });
      soraLayer.addChild(shadow);

      const groundPool = new Sprite(groundGlowTex);
      groundPool.anchor.set(0.5);
      groundPool.blendMode = "add";
      soraLayer.addChild(groundPool);

      const soraMesh = new MeshPlane({
        texture: soraTex,
        verticesX: 16,
        verticesY: 26,
      });
      const meshW = soraTex.width;
      const meshH = soraTex.height;
      soraMesh.pivot.set(meshW * 0.5, meshH * 0.96);
      soraMesh.tint = 0xe3ecfa;
      soraLayer.addChild(soraMesh);

      const posBuffer = soraMesh.geometry.getBuffer("aPosition");
      const restVerts = new Float32Array(posBuffer.data.length);
      restVerts.set(posBuffer.data as Float32Array);

      const lanternHalo = new Sprite(lanternTex);
      lanternHalo.anchor.set(0.5);
      lanternHalo.blendMode = "add";
      soraLayer.addChild(lanternHalo);

      world.addChild(soraLayer);

      // ---- Layer 4: Foreground golden fireflies ----
      const ffLayer = new Container();
      const fireflies: Firefly[] = [];
      for (let i = 0; i < 16; i++) {
        const g = new Graphics();
        const r = 1.3 + Math.random() * 2.0;
        g.circle(0, 0, r * 2.5).fill({ color: 0xf4b860, alpha: 0.22 });
        g.circle(0, 0, r).fill({ color: 0xffe6a3, alpha: 0.92 });
        const fx = Math.random() * STAGE_W;
        const fy = STAGE_H * (0.48 + Math.random() * 0.44);
        g.position.set(fx, fy);
        ffLayer.addChild(g);
        fireflies.push({
          gfx: g,
          x: fx,
          y: fy,
          phase: Math.random() * Math.PI * 2,
          speed: 0.65 + Math.random() * 0.9,
          drift: 16 + Math.random() * 26,
        });
      }
      world.addChild(ffLayer);

      const layoutWorld = () => {
        const vw = pixi.screen.width;
        const vh = pixi.screen.height;
        const isPortrait = vh > vw;
        const scale = Math.max(vw / STAGE_W, vh / STAGE_H);
        world.scale.set(scale);
        const focalX = isPortrait ? 0.28 : 0.5;
        world.position.set(
          (vw - STAGE_W * scale) * focalX,
          (vh - STAGE_H * scale) * 0.5,
        );
      };
      layoutWorld();
      const onResize = () => layoutWorld();
      window.addEventListener("resize", onResize);

      let reported = false;
      let elapsed = 0;
      let smoothScroll = 0;

      const tickerFn = () => {
        const dt = Math.min(0.05, pixi.ticker.deltaMS / 1000);
        elapsed += dt;

        const rawScroll = Math.max(0, Math.min(1, localProgressRef.current));
        smoothScroll += (rawScroll - smoothScroll) * 0.14;
        pointer.sx += (pointer.x - pointer.sx) * 0.08;
        pointer.sy += (pointer.y - pointer.sy) * 0.08;

        const px = reducedMotion ? 0 : pointer.sx;
        const py = reducedMotion ? 0 : pointer.sy;
        const t = reducedMotion ? 0 : elapsed;

        // 1. Virtual 2.5D camera
        bgContainer.position.set(
          STAGE_W * 0.5 - px * 12,
          STAGE_H * 0.5 - py * 5 - smoothScroll * 14,
        );
        bgContainer.scale.set(bgBaseScale * (1 + smoothScroll * 0.04));

        // 2. Real visible locomotive & carriage approaching smoothly along the straight station platform line
        // Keeps wheels aligned on the straight horizon rail segment (y = 482 -> 502) beside the station!
        const locoScale = 0.19 + smoothScroll * 0.085;
        const coachScale = locoScale * 0.96;
        const locoPos = toRailLocal(756 - smoothScroll * 108, 492 + smoothScroll * 18);
        const coachGap = (locoTex.width * 0.5 + coachTex.width * 0.5 - 24) * locoScale;
        const coachPos = { x: locoPos.x + coachGap, y: locoPos.y - 3 };
        const bob = Math.sin(t * 4.2) * 0.45;
        const pulse = 0.85 + 0.15 * Math.sin(t * 2.8);

        locoSprite.position.set(locoPos.x, locoPos.y + bob);
        locoSprite.scale.set(locoScale);
        locoShadow.position.set(locoPos.x, locoPos.y + 2);
        locoShadow.scale.set(locoScale * 1.15, locoScale * 0.72);

        coachSprite.position.set(coachPos.x, coachPos.y + bob * 0.85);
        coachSprite.scale.set(coachScale);
        coachShadow.position.set(coachPos.x, coachPos.y + 2);
        coachShadow.scale.set(coachScale * 1.08, coachScale * 0.68);

        const lampX = locoPos.x - locoTex.width * 0.34 * locoScale;
        const lampY = locoPos.y - locoTex.height * 0.46 * locoScale;
        headlampHalo.position.set(lampX, lampY);
        headlampHalo.scale.set(0.32 + smoothScroll * 0.25);
        headlampHalo.alpha = 0.68 * pulse;

        railReflect.position.set(lampX, lampY + 4);
        railReflect.scale.set(0.45 + smoothScroll * 0.45, 0.22 + smoothScroll * 0.15);
        railReflect.rotation = -0.1;
        railReflect.alpha = 0.4 * pulse;

        const lightPos = { x: locoPos.x - locoTex.width * 0.24 * locoScale, y: locoPos.y - locoTex.height * 0.78 * locoScale };

        // Trailing steam plume drifting gently upward from behind the station bend
        for (const pf of puffs) {
          pf.age += dt;
          if (pf.age > pf.life) pf.age = 0;
          const r = pf.age / pf.life;
          pf.sprite.x = lightPos.x + pf.vx * pf.age + Math.sin(t * 1.2 + pf.baseScale * 10) * 6;
          pf.sprite.y = lightPos.y - 14 + pf.vy * pf.age;
          pf.sprite.scale.set(pf.baseScale * (0.6 + r * 1.7));
          pf.sprite.alpha = Math.sin(r * Math.PI) * (0.2 + smoothScroll * 0.16);
        }

        stationGlow.alpha = 0.32 + 0.1 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 7.3);

        skyFx.position.set(-px * 8, -py * 4);
        for (const st of stars) {
          st.g.alpha = st.a * (0.55 + 0.45 * Math.sin(t * st.speed + st.phase));
        }
        for (const cl of clouds) {
          cl.s.x = ((cl.baseX + t * cl.vx) % (STAGE_W + 640)) - 320;
        }

        mistLayer.position.set(-px * 26, -py * 6);
        for (const m of mists) {
          m.s.x = ((m.offset + t * m.speed) % (STAGE_W + 640)) - 320;
          m.s.y = m.y + Math.sin(t * 0.4 + m.offset * 0.01) * 4;
        }

        // 3. Sora — grounded on left-foreground beside the track
        const soraScale = 0.56 + smoothScroll * 0.05;
        const soraX = STAGE_W * (0.31 - smoothScroll * 0.02) - px * 28;
        const soraY = STAGE_H * (0.915 + smoothScroll * 0.012) - py * 5;
        soraLayer.position.set(soraX, soraY);
        soraMesh.scale.set(soraScale);
        shadow.scale.set(soraScale * 1.55);
        shadow.position.set(-4, -10 * soraScale);

        const verts = posBuffer.data as Float32Array;
        for (let i = 0; i < verts.length; i += 2) {
          const rx = restVerts[i];
          const ry = restVerts[i + 1];
          const nx = rx / meshW;
          const ny = ry / meshH;
          let dx = 0;
          let dy = 0;

          if (ny < 0.72) {
            const w = Math.max(0, 1 - ny / 0.72);
            dy += Math.sin(t * 1.45) * 3.2 * w;
          }
          if (nx < 0.48 && ny > 0.14 && ny < 0.45) {
            const tip = Math.pow(Math.max(0, (0.48 - nx) / 0.48), 1.35);
            const yEnv = Math.sin(((ny - 0.14) / 0.31) * Math.PI);
            dx += Math.sin(t * 3.4 + ny * 9.0 + nx * 6.0) * 13.5 * tip * yEnv;
            dy += Math.cos(t * 2.9 + nx * 10.0) * 8.5 * tip * yEnv;
          }
          if (ny < 0.24 && nx < 0.56) {
            const hTip = Math.max(0, (0.56 - nx) / 0.56);
            dx += Math.sin(t * 2.4 + ny * 12.0) * 4.8 * hTip;
          }
          if (ny > 0.5 && ny < 0.82 && nx < 0.7) {
            const hem = Math.sin(((ny - 0.5) / 0.32) * Math.PI);
            const side = Math.max(0, (0.7 - nx) / 0.7);
            dx += Math.sin(t * 2.1 + ny * 6.5) * 9.0 * hem * side;
            dy += Math.cos(t * 1.8 + nx * 5.0) * 3.0 * hem * side;
          }
          if (nx > 0.72 && ny > 0.38 && ny < 0.6) {
            const lw = Math.max(0, (nx - 0.72) / 0.28);
            dx += Math.sin(t * 1.9) * 5.2 * lw;
          }

          verts[i] = rx + dx;
          verts[i + 1] = ry + dy;
        }
        posBuffer.update();

        const lSway = Math.sin(t * 1.9) * 5.2 * soraScale;
        const lanternLocalX = meshW * 0.38 * soraScale + lSway;
        const lanternLocalY = -meshH * 0.48 * soraScale;
        const flicker = 0.82 + 0.14 * Math.sin(t * 6.4) + 0.08 * Math.sin(t * 13.2);
        lanternHalo.position.set(lanternLocalX, lanternLocalY);
        lanternHalo.scale.set(0.86 * flicker * (soraScale / 0.56));
        lanternHalo.alpha = 0.52 * flicker;

        groundPool.position.set(lanternLocalX - 18, -14 * soraScale);
        groundPool.scale.set(1.22 * flicker, 0.38 * flicker);
        groundPool.alpha = 0.44 * flicker;

        ffLayer.position.set(-px * 40, -py * 10);
        for (const f of fireflies) {
          const driftX = Math.sin(t * f.speed + f.phase) * f.drift;
          const driftY = Math.cos(t * f.speed * 0.75 + f.phase * 1.4) * (f.drift * 0.6);
          f.gfx.position.set(f.x + driftX, f.y + driftY);
          f.gfx.alpha = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.8 + f.phase), 2);
        }

        if (!reported) {
          reported = true;
          pixi.canvas.style.opacity = "1";
          onReadyRef.current?.();
        }
      };

      pixi.ticker.add(tickerFn);
    };

    void boot();

    return () => {
      disposed = true;
      window.removeEventListener("pointermove", onPointerMove);
      if (app) {
        app.destroy(true, { children: true });
        app = null;
      }
    };
  }, [localProgressRef]);

  return (
    <div
      ref={hostRef}
      className="scene01-pixi-host"
      aria-hidden="true"
    />
  );
});
