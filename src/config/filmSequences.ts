export type FilmSequence = {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  /** Cohesive, clear story beat connecting Sora's lantern, memory, and return. */
  line: string;
  /** Full native 1280x720 24fps zero-B-frame GOP-4 H.264 MP4. */
  videoSrc: string;
  /** Original crisp 1600x900 painted WebP poster shown instantly & under reduced motion. */
  poster: string;
  /** Desktop object-position to frame Sora / train / focal point cleanly. */
  positionDesktop: string;
  /** Mobile portrait object-position so Sora & lantern are never cropped off. */
  positionMobile: string;
  /** Relative scroll distance weight (sum defines film pacing). */
  scrollWeight: number;
  /** Tone for minimal text contrast treatment. */
  tone: "night" | "dawn";
  /** Ambient filter cutoff Hz for optional Web Audio wind bed. */
  ambienceFreq: number;
};

/**
 * Legacy video and poster paths are retained for the archived player.
 * The seven interactive chapters form one
 * continuous emotional arc: Sora carries her brass lantern aboard phantom train
 * No. 09 Tsukikage, travels through memory, learns to let go, and returns home at dawn.
 */
export const filmSequences: readonly FilmSequence[] = [
  {
    id: "01-invitation",
    chapter: "01",
    title: "The Last Train",
    subtitle: "Moonlit Track · 11:58 PM",
    line: "Sora brings her lantern to the last train of the night.",
    videoSrc: "/assets/cinematic-hq/01-invitation.mp4",
    poster: "/assets/scenes/scene-01-invitation.webp",
    positionDesktop: "50% 42%",
    positionMobile: "40% 42%",
    scrollWeight: 1.15,
    tone: "night",
    ambienceFreq: 320,
  },
  {
    id: "02-carriage",
    chapter: "02",
    title: "No. 09 Tsukikage",
    subtitle: "Inside the Phantom Train",
    line: "In the glass, the lights of home grow small.",
    videoSrc: "/assets/cinematic-hq/02-carriage.mp4",
    poster: "/assets/scenes/scene-03-carriage.webp",
    positionDesktop: "48% 44%",
    positionMobile: "42% 44%",
    scrollWeight: 1.25,
    tone: "night",
    ambienceFreq: 240,
  },
  {
    id: "03-underwater",
    chapter: "03",
    title: "The Memory Sea",
    subtitle: "Submerged Viaduct",
    line: "Below the tide, she hears the words she left unsaid.",
    videoSrc: "/assets/cinematic-hq/03-underwater.mp4",
    poster: "/assets/scenes/scene-04a-underwater.webp",
    positionDesktop: "50% 48%",
    positionMobile: "45% 48%",
    scrollWeight: 1.1,
    tone: "night",
    ambienceFreq: 190,
  },
  {
    id: "04-sakura",
    chapter: "04",
    title: "The Bridge of Returns",
    subtitle: "Dusk Courtyard",
    line: "For one more moment, she holds on to spring.",
    videoSrc: "/assets/cinematic-hq/04-sakura.mp4",
    poster: "/assets/scenes/scene-04b-sakura.webp",
    positionDesktop: "54% 48%",
    positionMobile: "58% 48%",
    scrollWeight: 1.15,
    tone: "night",
    ambienceFreq: 420,
  },
  {
    id: "05-islands",
    chapter: "05",
    title: "Above the Clouds",
    subtitle: "The Sky Viaduct",
    line: "A river of clouds carries her past the last island.",
    videoSrc: "/assets/cinematic-hq/05-islands.mp4",
    poster: "/assets/scenes/scene-04c-islands.webp",
    positionDesktop: "52% 48%",
    positionMobile: "50% 48%",
    scrollWeight: 1.1,
    tone: "night",
    ambienceFreq: 520,
  },
  {
    id: "06-observatory",
    chapter: "06",
    title: "Beyond the Moon",
    subtitle: "The Celestial Observatory",
    line: "Her light scatters into the stars. One by one, they answer.",
    videoSrc: "/assets/cinematic-hq/06-observatory.mp4",
    poster: "/assets/scenes/scene-05-observatory.webp",
    positionDesktop: "48% 45%",
    positionMobile: "36% 45%",
    scrollWeight: 1.3,
    tone: "night",
    ambienceFreq: 360,
  },
  {
    id: "07-return",
    chapter: "07",
    title: "First Light",
    subtitle: "Sunrise Valley",
    line: "The train carries her goodbye into the morning.",
    videoSrc: "/assets/cinematic-hq/07-return.mp4",
    poster: "/assets/scenes/scene-08-sunrise.webp",
    positionDesktop: "42% 46%",
    positionMobile: "34% 46%",
    scrollWeight: 1.2,
    tone: "dawn",
    ambienceFreq: 600,
  },
];

export const TOTAL_SCROLL_WEIGHT = filmSequences.reduce(
  (sum, seq) => sum + seq.scrollWeight,
  0,
);

/** Normalized [start, end] range of each sequence along the film progress [0..1]. */
export const sequenceRanges = (() => {
  let cursor = 0;
  return filmSequences.map((seq) => {
    const start = cursor / TOTAL_SCROLL_WEIGHT;
    cursor += seq.scrollWeight;
    const end = cursor / TOTAL_SCROLL_WEIGHT;
    return { id: seq.id, start, end, span: end - start };
  });
})();
