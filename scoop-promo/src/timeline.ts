// Beat grid of "Cat Walk" (Arulo, Mixkit free licence): 129.995 BPM, maxres 9 ms.
// Fitted with librosa least squares: t0 = 0.24694 s, T = 0.461563 s.
// The film starts the track at original beat 16 so the drop (orig beat 64)
// lands on film beat 48 and the breakdown (orig beat 96) on film beat 80.
export const FPS = 30;
export const T_BEAT = 0.461563;
export const BEAT = T_BEAT * FPS; // 13.847 frames
export const MUSIC_START_BEAT = 16;
export const MUSIC_TRIM = Math.round((0.24694 + MUSIC_START_BEAT * T_BEAT) * FPS); // 229f

/** film beat -> frame */
export const bf = (v: number) => Math.round(v * BEAT);

// Single source of truth for the cut list (film beats).
export const SHOTS = {
  credit: { from: bf(0), to: bf(6) },
  brand: { from: bf(6), to: bf(16) },
  hero: { from: bf(16), to: bf(32) },
  flav: { from: bf(32), to: bf(40) },
  rail: { from: bf(40), to: bf(48) },
  flash: { from: bf(48), to: bf(56) },
  counter: { from: bf(56), to: bf(66) },
  till: { from: bf(66), to: bf(76) },
  mobile: { from: bf(76), to: bf(88) },
  outro: { from: bf(88), to: bf(100) },
  sign: { from: bf(100), to: bf(108) },
} as const;

export type ShotKey = keyof typeof SHOTS;
export const dur = (k: ShotKey) => SHOTS[k].to - SHOTS[k].from;
export const TOTAL = SHOTS.sign.to;
