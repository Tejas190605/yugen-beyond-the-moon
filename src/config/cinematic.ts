export type CinematicClipId =
  | "01-invitation"
  | "02-station"
  | "03-carriage"
  | "04-underwater"
  | "05-sakura"
  | "06-islands"
  | "07-observatory"
  | "08-return";

export type CinematicClipSpec = {
  id: CinematicClipId;
  /** Short-GOP H.264 MP4 path inside public/assets/cinematic/. */
  src: string;
  /** Existing painted WebP plate rendered immediately as poster & fallback. */
  poster: string;
  /** Actual duration in seconds. */
  targetSeconds: number;
  /** True when verified on disk in public/assets/cinematic/. */
  enabled: boolean;
  /** Continuous ambient loop or deterministic bidirectional scroll scrub. */
  mode: "idle-loop" | "scroll-scrub";
};

/**
 * All 8 multipurpose real animated clips generated via Google Flow (Omni 1.2 Flash, 16:9, 720p)
 * and re-encoded locally with short-GOP (-g 6) for smooth forward & reverse scroll seeking.
 */
export const cinematicClips: Record<CinematicClipId, CinematicClipSpec> = {
  "01-invitation": {
    id: "01-invitation",
    src: "/assets/cinematic/01-invitation.mp4",
    poster: "/assets/scenes/scene-01-invitation.webp",
    targetSeconds: 5.88,
    enabled: true,
    mode: "idle-loop",
  },
  "02-station": {
    id: "02-station",
    src: "/assets/cinematic/02-station.mp4",
    poster: "/assets/scenes/scene-02-station.webp",
    targetSeconds: 8,
    enabled: true,
    mode: "scroll-scrub",
  },
  "03-carriage": {
    id: "03-carriage",
    src: "/assets/cinematic/03-carriage.mp4",
    poster: "/assets/scenes/scene-03-carriage.webp",
    targetSeconds: 8,
    enabled: true,
    mode: "scroll-scrub",
  },
  "04-underwater": {
    id: "04-underwater",
    src: "/assets/cinematic/04-underwater.mp4",
    poster: "/assets/scenes/scene-04a-underwater.webp",
    targetSeconds: 6,
    enabled: true,
    mode: "scroll-scrub",
  },
  "05-sakura": {
    id: "05-sakura",
    src: "/assets/cinematic/05-sakura.mp4",
    poster: "/assets/scenes/scene-04b-sakura.webp",
    targetSeconds: 6,
    enabled: true,
    mode: "scroll-scrub",
  },
  "06-islands": {
    id: "06-islands",
    src: "/assets/cinematic/06-islands.mp4",
    poster: "/assets/scenes/scene-04c-islands.webp",
    targetSeconds: 6,
    enabled: true,
    mode: "scroll-scrub",
  },
  "07-observatory": {
    id: "07-observatory",
    src: "/assets/cinematic/07-observatory.mp4",
    poster: "/assets/scenes/scene-05-observatory.webp",
    targetSeconds: 8,
    enabled: true,
    mode: "scroll-scrub",
  },
  "08-return": {
    id: "08-return",
    src: "/assets/cinematic/08-return.mp4",
    poster: "/assets/scenes/scene-08-sunrise.webp",
    targetSeconds: 6,
    enabled: true,
    mode: "idle-loop",
  },
};
