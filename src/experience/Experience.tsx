import { useEffect } from "react";
import { Chrome } from "../components/Chrome";
import { ScrollTrigger } from "../lib/gsap";
import { Invitation } from "../scenes/Invitation";
import { MidnightStation } from "../scenes/MidnightStation";
import { Traveller } from "../scenes/Traveller";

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
      </main>
    </>
  );
}
