import { release, type SceneArtwork } from "../config/release";

type PlateProps = {
  src: SceneArtwork | null;
  priority?: boolean;
};

export function Plate({ src, priority = false }: PlateProps) {
  if (!src) return null;
  return (
    <picture>
      {src.mobile ? (
        <source media="(max-width: 767px)" srcSet={src.mobile} />
      ) : null}
      <img
        className="plate"
        src={src.desktop}
        alt=""
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export function filmLabel() {
  return `${release.title} — ${release.subtitle}`;
}
