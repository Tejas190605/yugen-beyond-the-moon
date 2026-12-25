import { useCallback, useEffect, useRef } from "react";
import { Chrome } from "../components/Chrome";
import { ScrollTrigger } from "../lib/gsap";
import { Invitation } from "../scenes/Invitation";
import { MidnightStation } from "../scenes/MidnightStation";
import { Traveller } from "../scenes/Traveller";
import { WorldsBetween } from "../scenes/WorldsBetween";
import { BeyondTheMoon } from "../scenes/BeyondTheMoon";
import { Premiere } from "../scenes/Premiere";
import { Soundtrack } from "../scenes/Soundtrack";
import { ReturnSunrise } from "../scenes/ReturnSunrise";

export function Experience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleTrailerPlay = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
  }, []);

  const handleAudioPlay = useCallback(() => {
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const frame = window.requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <>
      <Chrome />
      <main>
        <Invitation />
        <MidnightStation />
        <Traveller />
        <WorldsBetween />
        <BeyondTheMoon />
        <Premiere videoRef={videoRef} onTrailerPlay={handleTrailerPlay} />
        <Soundtrack audioRef={audioRef} onAudioPlay={handleAudioPlay} />
        <ReturnSunrise />
      </main>
    </>
  );
}
