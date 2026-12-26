export type ParticleKind =
  | "fireflies"
  | "dust"
  | "bubbles"
  | "petals"
  | "cloudmotes"
  | "stars"
  | "dawn";

export type FilmSequence = {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  line: string;
  /** Desktop WebP frame count (1152x648 @ 8fps). */
  desktopFrames: number;
  /** Mobile WebP frame count (640x360 @ 6fps). */
  mobileFrames: number;
  /** Painted poster fallback shown instantly before frame 001 decodes. */
  poster: string;
  /** Focal point [0..1] for object-fit: cover framing across viewports. */
  focalX: number;
  focalY: number;
  /** Relative scroll distance weight (sum defines pacing). */
  scrollWeight: number;
  /** Subtle atmospheric edge wash colour (RGB string). */
  gradeTint: string;
  /** Subtle atmospheric overlay tint opacity (0..0.18). */
  gradeAlpha: number;
  /** Environmental particle layer rendered over the animated sequence. */
  particles: ParticleKind;
  /** Whether the chapter uses warm dawn ink instead of moon ink. */
  tone: "night" | "dawn";
  /** Ambient filter cutoff Hz for optional Web Audio wind bed. */
  ambienceFreq: number;
};

/**
 * 7 unique, continuous cinematic sequences converted via FFmpeg from
 * existing Google Flow animated MP4 footage into optimized desktop & mobile WebP sequences.
 */
export const filmSequences: readonly FilmSequence[] = [
  {
    id: "01-invitation",
    chapter: "01",
    title: "The Invitation",
    subtitle: "Moonlit Track · 11:58 PM",
    line: "Sora follows the glowing lantern down the moonlit track.",
    desktopFrames: 47,
    mobileFrames: 35,
    poster: "/assets/scenes/scene-01-invitation.webp",
    focalX: 0.5,
    focalY: 0.44,
    scrollWeight: 1.05,
    gradeTint: "12, 20, 48",
    gradeAlpha: 0.08,
    particles: "fireflies",
    tone: "night",
    ambienceFreq: 320,
  },
  {
    id: "02-carriage",
    chapter: "02",
    title: "No. 09 Tsukikage",
    subtitle: "Inside the Phantom Train",
    line: "A train that runs only beneath a full moon.",
    desktopFrames: 64,
    mobileFrames: 48,
    poster: "/assets/scenes/scene-03-carriage.webp",
    focalX: 0.48,
    focalY: 0.45,
    scrollWeight: 1.15,
    gradeTint: "28, 20, 29",
    gradeAlpha: 0.07,
    particles: "dust",
    tone: "night",
    ambienceFreq: 240,
  },
  {
    id: "03-underwater",
    chapter: "03",
    title: "Submerged Viaduct",
    subtitle: "The Memory Sea",
    line: "Lanterns burn beneath the silent tide.",
    desktopFrames: 48,
    mobileFrames: 36,
    poster: "/assets/scenes/scene-04a-underwater.webp",
    focalX: 0.48,
    focalY: 0.5,
    scrollWeight: 1.05,
    gradeTint: "8, 51, 68",
    gradeAlpha: 0.1,
    particles: "bubbles",
    tone: "night",
    ambienceFreq: 190,
  },
  {
    id: "04-sakura",
    chapter: "04",
    title: "Petals at Dusk",
    subtitle: "The Bridge of Returns",
    line: "Every window opens onto a memory left behind.",
    desktopFrames: 48,
    mobileFrames: 36,
    poster: "/assets/scenes/scene-04b-sakura.webp",
    focalX: 0.56,
    focalY: 0.48,
    scrollWeight: 1.05,
    gradeTint: "46, 25, 66",
    gradeAlpha: 0.08,
    particles: "petals",
    tone: "night",
    ambienceFreq: 420,
  },
  {
    id: "05-islands",
    chapter: "05",
    title: "Above the Clouds",
    subtitle: "The Sky Viaduct",
    line: "Bound beyond the horizon where clouds become rivers.",
    desktopFrames: 48,
    mobileFrames: 36,
    poster: "/assets/scenes/scene-04c-islands.webp",
    focalX: 0.52,
    focalY: 0.48,
    scrollWeight: 1.05,
    gradeTint: "43, 59, 117",
    gradeAlpha: 0.06,
    particles: "cloudmotes",
    tone: "night",
    ambienceFreq: 520,
  },
  {
    id: "06-observatory",
    chapter: "06",
    title: "Beyond the Moon",
    subtitle: "The Celestial Observatory",
    line: "Where every lost hour turns back toward dawn.",
    desktopFrames: 64,
    mobileFrames: 48,
    poster: "/assets/scenes/scene-05-observatory.webp",
    focalX: 0.48,
    focalY: 0.46,
    scrollWeight: 1.2,
    gradeTint: "16, 16, 43",
    gradeAlpha: 0.08,
    particles: "stars",
    tone: "night",
    ambienceFreq: 360,
  },
  {
    id: "07-return",
    chapter: "07",
    title: "First Light",
    subtitle: "The Return",
    line: "Not every journey takes us somewhere new. Some bring us home.",
    desktopFrames: 48,
    mobileFrames: 36,
    poster: "/assets/scenes/scene-08-sunrise.webp",
    focalX: 0.42,
    focalY: 0.46,
    scrollWeight: 1.1,
    gradeTint: "246, 204, 152",
    gradeAlpha: 0.07,
    particles: "dawn",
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

export function getFrameUrl(
  sequenceId: string,
  frameIndex: number,
  isMobile: boolean,
): string {
  const tier = isMobile ? "mobile" : "desktop";
  const num = String(frameIndex + 1).padStart(3, "0");
  return `/assets/frames/${tier}/${sequenceId}/${num}.webp`;
}
