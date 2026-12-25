export type CinematicClipId =
  | "01-invitation-idle"
  | "01-02-walk-to-station"
  | "02-train-arrival"
  | "02-03-board-train"
  | "03-carriage-journey"
  | "03-04a-window-dive"
  | "04a-underwater-journey"
  | "04a-04b-world-transition"
  | "04b-sakura-journey"
  | "04b-04c-world-transition"
  | "04c-cloud-journey"
  | "04c-05-observatory-transition"
  | "05-celestial-climax"
  | "05-06-premiere-reveal"
  | "08-sunrise-return";

export type CinematicClipSpec = {
  id: CinematicClipId;
  /** Path inside public/ once generated externally (e.g. Google Flow / Veo). */
  src: string;
  /** Existing painted WebP plate displayed immediately as poster & fallback. */
  poster: string;
  /** Recommended duration in seconds when generating externally. */
  targetSeconds: number;
  /** Whether the real MP4 is present in public/assets/cinematic/. */
  enabled: boolean;
  /** Playback mode: continuous ambient loop or deterministic scroll scrub. */
  mode: "idle-loop" | "scroll-scrub";
};

/**
 * Planned cinematic video pipeline for YŪGEN V3.
 * All clips start with `enabled: false` until real animated footage is generated
 * externally and placed in `public/assets/cinematic/`.
 * Flip `enabled: true` per clip once its short-GOP MP4 is in place.
 */
export const cinematicClips: Record<CinematicClipId, CinematicClipSpec> = {
  "01-invitation-idle": {
    id: "01-invitation-idle",
    src: "/assets/cinematic/01-invitation-idle.mp4",
    poster: "/assets/scenes/scene-01-invitation.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "idle-loop",
  },
  "01-02-walk-to-station": {
    id: "01-02-walk-to-station",
    src: "/assets/cinematic/01-02-walk-to-station.mp4",
    poster: "/assets/scenes/scene-01-invitation.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "02-train-arrival": {
    id: "02-train-arrival",
    src: "/assets/cinematic/02-train-arrival.mp4",
    poster: "/assets/scenes/scene-02-station.webp",
    targetSeconds: 8,
    enabled: false,
    mode: "scroll-scrub",
  },
  "02-03-board-train": {
    id: "02-03-board-train",
    src: "/assets/cinematic/02-03-board-train.mp4",
    poster: "/assets/scenes/scene-02-station.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "03-carriage-journey": {
    id: "03-carriage-journey",
    src: "/assets/cinematic/03-carriage-journey.mp4",
    poster: "/assets/scenes/scene-03-carriage.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "03-04a-window-dive": {
    id: "03-04a-window-dive",
    src: "/assets/cinematic/03-04a-window-dive.mp4",
    poster: "/assets/scenes/scene-03-carriage.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04a-underwater-journey": {
    id: "04a-underwater-journey",
    src: "/assets/cinematic/04a-underwater-journey.mp4",
    poster: "/assets/scenes/scene-04a-underwater.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04a-04b-world-transition": {
    id: "04a-04b-world-transition",
    src: "/assets/cinematic/04a-04b-world-transition.mp4",
    poster: "/assets/scenes/scene-04a-underwater.webp",
    targetSeconds: 5,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04b-sakura-journey": {
    id: "04b-sakura-journey",
    src: "/assets/cinematic/04b-sakura-journey.mp4",
    poster: "/assets/scenes/scene-04b-sakura.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04b-04c-world-transition": {
    id: "04b-04c-world-transition",
    src: "/assets/cinematic/04b-04c-world-transition.mp4",
    poster: "/assets/scenes/scene-04b-sakura.webp",
    targetSeconds: 5,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04c-cloud-journey": {
    id: "04c-cloud-journey",
    src: "/assets/cinematic/04c-cloud-journey.mp4",
    poster: "/assets/scenes/scene-04c-islands.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "04c-05-observatory-transition": {
    id: "04c-05-observatory-transition",
    src: "/assets/cinematic/04c-05-observatory-transition.mp4",
    poster: "/assets/scenes/scene-04c-islands.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "05-celestial-climax": {
    id: "05-celestial-climax",
    src: "/assets/cinematic/05-celestial-climax.mp4",
    poster: "/assets/scenes/scene-05-observatory.webp",
    targetSeconds: 7,
    enabled: false,
    mode: "scroll-scrub",
  },
  "05-06-premiere-reveal": {
    id: "05-06-premiere-reveal",
    src: "/assets/cinematic/05-06-premiere-reveal.mp4",
    poster: "/assets/scenes/scene-06-cinema.webp",
    targetSeconds: 6,
    enabled: false,
    mode: "scroll-scrub",
  },
  "08-sunrise-return": {
    id: "08-sunrise-return",
    src: "/assets/cinematic/08-sunrise-return.mp4",
    poster: "/assets/scenes/scene-08-sunrise.webp",
    targetSeconds: 8,
    enabled: false,
    mode: "idle-loop",
  },
};
