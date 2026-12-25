import { useEffect } from "react";
import { Chrome } from "../components/Chrome";
import { ScrollTrigger } from "../lib/gsap";
import { Invitation } from "../scenes/Invitation";
import { MidnightStation } from "../scenes/MidnightStation";
import { PremiereHold, Traveller } from "../scenes/Traveller";
import { WorldsBetween } from "../scenes/WorldsBetween";
import { BeyondTheMoon } from "../scenes/BeyondTheMoon";

export function Experience() {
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
        <PremiereHold />
      </main>
    </>
  );
}
