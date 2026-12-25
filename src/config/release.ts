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
  attribution: string;
  coverArt: string | null;
  poster: string | null;
  trailerUrl: string | null;
  audioUrl: string | null;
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
  holdLine: "The screening room opens in the next sequence.",
  attribution:
    "An original concept by Tejas Sawant. Not a production of The Moon Devs.",
  coverArt: "/assets/scenes/scene-01-invitation.webp",
  poster: null,
  trailerUrl: null,
  audioUrl: null,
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
    premiere: null,
    soundtrack: null,
    sunrise: null,
  },
  credits: [
    { role: "Concept & experience", name: "Tejas Sawant" },
    { role: "Film & music", name: "Fictional concept" },
  ],
  links: [],
  social: {
    title: "YŪGEN — Beyond the Moon",
    description:
      "An original fictional anime short-film concept about Sora and the phantom train Tsukikage.",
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
    premiere: "#1a1626",
    soundtrack: "#231926",
    sunrise: "#f6d6b8",
  },
  film: {
    runtime: "12 min",
    year: "2026",
    genre: "Animated short",
    language: "Visual",
  },
};
