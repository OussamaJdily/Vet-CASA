import { bf, SEC } from './timeline';
import { COUNTER_CLICKS, SITE_CLICK } from './Site';

// SFX pin table. `at` = the frame where the sound's PEAK must land on picture.
// Film subtracts each file's measured peak lag (librosa RMS, 10 ms hop) + AAC offset.
export type Sfx = { at: number; src: string; volume: number; tail?: number; note: string };

export const LAG: Record<string, number> = {
  'air-woosh-quick': 7,
  'bass-hit-short': 3,
  'camera-shutter-hard': 4,
  'clock-knob-spin': 3,
  'impact-cine-big': 65,
  'liquid-bubble': 2,
  'paper-move-quick': 10,
  pop: 1,
  'riser-cine': 31,
  'shimmer-sparkle-sweep': 28,
  'sparkle-poof-hit': 3,
  'sparkle-touch': 14,
  'sweep-fast-small': 10,
  'switch-click-quick': 0,
  'switch-tap': 0,
  'swoosh-quick': 10,
  'whoosh-big': 22,
  'whoosh-fast': 22,
  'wind-swoosh-short': 5,
};
export const OUTPUT_OFFSET = 1;

const LANDS = [
  [bf(1), bf(1.5), bf(2)],
  [bf(4), bf(4.5), bf(5)],
  [bf(6.25), bf(6.5), bf(6.75)],
];
const site = (l: number) => SEC.site.from + l;
const looks = (l: number) => SEC.looks.from + l;

export const SFX: Sfx[] = [
  // HOOK — reels spinning from frame 0, landings, clicks, floods
  { at: 4, src: 'clock-knob-spin', volume: 0.42, tail: 20, note: 'reels spinning (cold open)' },
  { at: bf(3.5) + 4, src: 'clock-knob-spin', volume: 0.36, tail: 18, note: 'reels re-spin 2' },
  { at: bf(5.75) + 4, src: 'clock-knob-spin', volume: 0.36, tail: 18, note: 'reels re-spin 3' },
  ...LANDS.flatMap((set, k) =>
    set.map((at, s) => ({
      at,
      src: s === 2 ? 'pop' : 'switch-tap',
      volume: s === 2 ? 0.55 : 0.38,
      tail: 14,
      note: `set ${k + 1} slot ${s + 1} lands`,
    })),
  ),
  ...LANDS.map((set, k) => ({ at: set[2] + 6, src: 'swoosh-quick', volume: 0.22, tail: 12, note: `flavour flood ${k + 1}` })),
  { at: bf(3.5), src: 'switch-click-quick', volume: 0.7, tail: 10, note: 'Shuffle click (hook)' },
  { at: bf(5.75), src: 'switch-click-quick', volume: 0.7, tail: 10, note: 'Shuffle click (hook) 2' },
  { at: bf(8) - 3, src: 'whoosh-fast', volume: 0.36, tail: 18, note: 'whip up to the site' },
  // SITE
  { at: site(SITE_CLICK), src: 'switch-click-quick', volume: 0.75, tail: 10, note: 'Shuffle click on the real site' },
  { at: site(SITE_CLICK) + 12, src: 'paper-move-quick', volume: 0.34, tail: 16, note: 'outfit carousels spin' },
  { at: bf(16) - 7, src: 'air-woosh-quick', volume: 0.3, tail: 14, note: 'flavour stripes cover' },
  { at: bf(16), src: 'riser-cine', volume: 0.36, tail: 4, note: 'push-in swell' },
  // DROP — slam #1
  { at: bf(16) + 1, src: 'impact-cine-big', volume: 0.72, tail: 50, note: 'DROP: scoop wordmark' },
  { at: bf(16) + 16, src: 'liquid-bubble', volume: 0.3, tail: 16, note: 'five scoops pop' },
  // LOOKS
  ...[0, 1, 2, 3].map((i) => ({
    at: bf(20 + i * 2) + 3,
    src: i % 2 ? 'whoosh-fast' : 'wind-swoosh-short',
    volume: 0.3,
    tail: 14,
    note: `look wipe ${i + 1}`,
  })),
  ...[0, 1, 2, 3].map((i) => ({
    at: looks(bf(20 + i * 2) - bf(20)) + 12,
    src: 'camera-shutter-hard',
    volume: 0.42,
    tail: 12,
    note: `look photo ${i + 1} lands`,
  })),
  { at: bf(28), src: 'sweep-fast-small', volume: 0.4, tail: 12, note: 'whip to flavours' },
  { at: bf(32), src: 'sweep-fast-small', volume: 0.36, tail: 12, note: 'whip to counter' },
  ...COUNTER_CLICKS.map((c, i) => ({ at: SEC.counter.from + Math.round(c), src: 'switch-click-quick', volume: 0.62, tail: 10, note: `counter click ${i + 1}` })),
  { at: bf(38) + 2, src: 'whoosh-big', volume: 0.3, tail: 20, note: 'phone rises' },
  // MOBILE perks + proof
  ...[40, 42, 44].map((b, i) => ({ at: bf(b), src: 'pop', volume: 0.45, tail: 12, note: `perk card ${i + 1}` })),
  { at: bf(46) + 2, src: 'sparkle-touch', volume: 0.34, tail: 26, note: 'five stars' },
  // VERBS on the dip
  ...[48, 49, 50].map((b, i) => ({ at: bf(b) + 2, src: 'bass-hit-short', volume: 0.5, tail: 20, note: `verb ${i + 1}` })),
  { at: bf(52) - 6, src: 'air-woosh-quick', volume: 0.3, tail: 14, note: 'stripes cover' },
  { at: bf(52), src: 'riser-cine', volume: 0.36, tail: 4, note: 'swell into the end slam' },
  // OUTRO — slam #2 (mix peak), CTA
  { at: bf(52) + 1, src: 'impact-cine-big', volume: 0.86, tail: 60, note: 'END SLAM: scoop' },
  { at: bf(54), src: 'pop', volume: 0.5, tail: 12, note: 'CTA pill' },
  { at: bf(56), src: 'switch-click-quick', volume: 0.75, tail: 10, note: 'CTA click' },
  { at: bf(56) + 1, src: 'sparkle-poof-hit', volume: 0.42, tail: 50, note: 'confetti' },
  // SIGN-OFF
  { at: SEC.sign.from + 16, src: 'shimmer-sparkle-sweep', volume: 0.24, tail: 40, note: 'agency mark' },
];
