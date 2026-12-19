// 30-second ad cut, locked to the beat grid of "Cat Walk" (Arulo, Mixkit free licence):
// 129.995 BPM, t0 = 0.24694 s, T = 0.461563 s (13.847 frames), fitted with librosa.
//
// Music edit (two splices on equivalent phrase positions, the track repeats every 128 beats):
//   film beats  0–48  <- original beats  48–96   groove, then the drop at film beat 16
//   film beats 48–65  <- original beats 224–241  the 4-beat dip, full return, the ending hit
export const FPS = 30;
export const T_BEAT = 0.461563;
export const BEAT = T_BEAT * FPS;
const T0 = 0.24694;
const orig = (b: number) => Math.round((T0 + b * T_BEAT) * FPS);
export const MUSIC = { a: orig(48), b: orig(224), splice: 48 };

/** film beat -> frame */
export const bf = (v: number) => Math.round(v * BEAT);
export const TOTAL = 900; // 65 beats = 30.0 s

// Section windows in absolute frames (overlaps are whip transitions).
export const SEC = {
  hook: { from: 0, to: bf(8) }, // 0–111
  site: { from: bf(8) - 10, to: bf(16) }, // 101–222, stripes cover at 222 (DROP)
  brand: { from: bf(16), to: bf(20) }, // 222–277
  looks: { from: bf(20), to: bf(28) + 6 }, // 277–394
  flav: { from: bf(28) - 6, to: bf(32) + 6 }, // 382–449
  counter: { from: bf(32) - 6, to: bf(38) + 6 }, // 437–532
  mobile: { from: bf(38) - 6, to: bf(48) }, // 520–665
  words: { from: bf(48), to: bf(52) + 2 }, // 665–722, stripes cover at 720
  outro: { from: bf(52), to: bf(61) }, // 720–845
  sign: { from: bf(61), to: TOTAL }, // 845–900
} as const;
export type SecKey = keyof typeof SEC;
export const len = (k: SecKey) => SEC[k].to - SEC[k].from;
/** absolute film beat -> frame local to a section */
export const lb = (k: SecKey, beat: number) => bf(beat) - SEC[k].from;
