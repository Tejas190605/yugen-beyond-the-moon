import { useEffect, useRef } from "react";
import { filmSequences } from "../config/filmSequences";

type AmbientAudioProps = {
  enabled: boolean;
  activeChapter: number;
};

/**
 * Subtle procedural environmental sound bed (filtered night wind / tide / dawn air)
 * layered cleanly behind the real score MP3 when the user enables immersive sound.
 * Strictly gated behind user interaction; zero fake music tracks.
 */
export function AmbientAudio({ enabled, activeChapter }: AmbientAudioProps) {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  useEffect(() => {
    if (!enabled) {
      const gain = gainRef.current;
      const ctx = ctxRef.current;
      if (gain && ctx) {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      }
      return;
    }

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      // Create 3-second looping pink-ish noise buffer for soft wind / tide texture
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.015) * 0.45;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = filmSequences[activeChapter]?.ambienceFreq ?? 320;
      filter.Q.value = 0.8;

      const gain = ctx.createGain();
      gain.gain.value = 0;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
      filterRef.current = filter;
    }

    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    if (gain) {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0.06, ctx.currentTime, 0.45);
    }
  }, [enabled, activeChapter]);

  // Smoothly sweep ambient filter frequency as chapters change
  useEffect(() => {
    const ctx = ctxRef.current;
    const filter = filterRef.current;
    if (!ctx || !filter || !enabled) return;
    const freq = filmSequences[activeChapter]?.ambienceFreq ?? 320;
    filter.frequency.setTargetAtTime(freq, ctx.currentTime, 0.65);
  }, [activeChapter, enabled]);

  useEffect(() => {
    return () => {
      const ctx = ctxRef.current;
      if (ctx) {
        void ctx.close();
        ctxRef.current = null;
      }
    };
  }, []);

  return null;
}
