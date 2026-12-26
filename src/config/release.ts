export type ReleaseLink = {
  label: string;
  href: string;
};

export type ReleaseCredit = {
  role: string;
  name: string;
};

export type SceneArtwork = {
  desktop: string;
  mobile: string | null;
};

export type ReleaseScene =
  | "invitation"
  | "station"
  | "carriage"
  | "underwater"
  | "sakura"
  | "islands"
  | "observatory"
  | "premiere"
  | "soundtrack"
  | "sunrise";

export type ReleaseConfig = {
  title: string;
  titleJa: string;
  subtitle: string;
  synopsis: string;
  whisper: string;
  carriageLines: readonly [string, string];
  holdLine: string;
  closingLine: string;
  attribution: string;
  coverArt: string | null;
  poster: string | null;
  posterDownload: string | null;
  trailerUrl: string | null;
  trailerLabel: string;
  audioUrl: string | null;
  audioWaveformUrl: string | null;
  soundtrackTitle: string;
  soundtrackSubtitle: string;
  scenes: Record<ReleaseScene, SceneArtwork | null>;
  credits: readonly ReleaseCredit[];
  links: readonly ReleaseLink[];
  social: {
    title: string;
    description: string;
    image: string | null;
  };
  theme: {
    invitation: string;
    station: string;
    carriage: string;
    underwater: string;
    sakura: string;
    islands: string;
    observatory: string;
    premiere: string;
    soundtrack: string;
    sunrise: string;
  };
  film: {
    runtime: string;
    year: string;
    genre: string;
    language: string;
  };
};

export const release: ReleaseConfig = {
  title: "YŪGEN",
  titleJa: "幽玄",
  subtitle: "Beyond the Moon",
  synopsis:
    "Sora boards phantom train No. 09 Tsukikage and rides through memories that lie beyond the moon.",
  whisper: "Scroll to board.",
  carriageLines: [
    "A train that runs only beneath a full moon.",
    "Every window opens onto a memory left behind.",
  ],
  holdLine: "The screening room opens beneath the rings.",
  closingLine:
    "Not every journey takes us somewhere new. Some bring us home.",
  attribution:
    "An original fictional concept by Tejas Sawant. Not a production of The Moon Devs.",
  coverArt: "/assets/scenes/scene-01-invitation.webp",
  poster: "/assets/scenes/scene-06-poster.webp",
  posterDownload: "/assets/scenes/yugen-poster.jpg",
  trailerUrl: "/assets/video/yugen-teaser-v2.mp4",
  trailerLabel: "Official Animated Concept Teaser · 0:48",
  audioUrl: "/assets/audio/yugen-score.mp3",
  audioWaveformUrl: "/assets/audio/yugen-waveform.json",
  soundtrackTitle: "Echoes of the Journey",
  soundtrackSubtitle: "Original Procedural Instrumental · D♭ Major · 0:48",
  scenes: {
    invitation: {
      desktop: "/assets/scenes/scene-01-invitation.webp",
      mobile: null,
    },
    station: {
      desktop: "/assets/scenes/scene-02-station.webp",
      mobile: null,
    },
    carriage: {
      desktop: "/assets/scenes/scene-03-carriage.webp",
      mobile: null,
    },
    underwater: {
      desktop: "/assets/scenes/scene-04a-underwater.webp",
      mobile: null,
    },
    sakura: {
      desktop: "/assets/scenes/scene-04b-sakura.webp",
      mobile: null,
    },
    islands: {
      desktop: "/assets/scenes/scene-04c-islands.webp",
      mobile: null,
    },
    observatory: {
      desktop: "/assets/scenes/scene-05-observatory.webp",
      mobile: null,
    },
    premiere: {
      desktop: "/assets/scenes/scene-06-cinema.webp",
      mobile: null,
    },
    soundtrack: {
      desktop: "/assets/scenes/scene-07-album.webp",
      mobile: null,
    },
    sunrise: {
      desktop: "/assets/scenes/scene-08-sunrise.webp",
      mobile: null,
    },
  },
  credits: [
    { role: "Concept & Direction", name: "Tejas Sawant" },
    { role: "Concept Artwork", name: "AI-Assisted Illustration" },
    { role: "Animated Sequences", name: "7 Google Flow Clips · WebP Frame Engine" },
    { role: "Concept Teaser", name: "AI-Animated Footage · 0:48" },
    { role: "Original Score", name: "Procedural Instrumental · 0:48" },
    { role: "Experience Design", name: "Lunar Frame" },
  ],
  links: [],
  social: {
    title: "YŪGEN — Beyond the Moon",
    description:
      "An original fictional anime short-film concept release about Sora and the phantom train Tsukikage.",
    image: "/assets/scenes/scene-01-invitation.webp",
  },
  theme: {
    invitation: "#0c1430",
    station: "#131833",
    carriage: "#1c141d",
    underwater: "#083344",
    sakura: "#2e1942",
    islands: "#2b3b75",
    observatory: "#10102b",
    premiere: "#131326",
    soundtrack: "#1f151d",
    sunrise: "#f6d6b8",
  },
  film: {
    runtime: "12 min",
    year: "2026",
    genre: "Animated short",
    language: "Visual",
  },
};
