import { useEffect, useRef } from "react";
import { release } from "../config/release";

export function Chrome() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.style.transform = `scaleY(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#premiere">
        Skip to trailer
      </a>
      <header className="chrome">
        <a className="wordmark" href="#invitation">
          <span>{release.title}</span>
          <span aria-hidden="true"> · </span>
          <span className="ja">{release.titleJa}</span>
        </a>
      </header>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" ref={fillRef} />
      </div>
    </>
  );
}
