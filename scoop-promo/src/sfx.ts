import { bf, SHOTS } from './timeline';
import { HERO_CLICKS } from './shots/Site';

// Declarative SFX pin table. `at` is the frame where the sound's PEAK must land
// (an on-screen action), always written relative to the cut list / beat grid.
// Main subtracts each file's measured peak lag (LAG, librosa RMS, 10 ms hop)
// plus the AAC output offset, so hits sit on the picture, not late.
export type Sfx = { at: number; src: string; volume: number; tail?: number; note: string };

export const LAG: Record<string, number> = {
  'air-woosh-deep': 15,
  'bass-hit-short': 3,
  'impact-cine-big': 65,
  'liquid-bubble': 2,
  'paper-move-quick': 10,
  'paper-slide': 10,
  'riser-cine': 31,
  'shimmer-sparkle-sweep': 28,
  'sparkle-touch': 14,
  sparkle: 44,
  'sweep-fast-small': 10,
  'switch-click-quick': 0,
  'switch-tap': 0,
  'swoosh-quick': 10,
  'transition-soft': 13,
  'whoosh-big': 22,
  'whoosh-fast': 22,
  'wind-swoosh-short': 5,
};
export const OUTPUT_OFFSET = 1; // AAC priming ≈ 1.3 f at 48 kHz

const heroClick = (i: number) => SHOTS.hero.from + Math.round(HERO_CLICKS[i]);

export const SFX: Sfx[] = [
  // credit + brand
  { at: SHOTS.credit.from + 30, src: 'shimmer-sparkle-sweep', volume: 0.3, tail: 50, note: 'agency mark settles' },
  ...[0, 0.75, 1.5, 2.25, 3].map((v, i) => ({
    at: bf(6 + v),
    src: i % 2 ? 'liquid-bubble' : 'switch-tap',
    volume: 0.5 - i * 0.05,
    tail: 18,
    note: `swatch ${i + 1} lands`,
  })),
  { at: bf(10.9), src: 'swoosh-quick', volume: 0.32, tail: 14, note: 'swatches gather' },
  { at: bf(12), src: 'bass-hit-short', volume: 0.7, tail: 30, note: 'wordmark stamp' },
  { at: SHOTS.brand.to - 2, src: 'whoosh-fast', volume: 0.4, tail: 20, note: 'strawberry iris' },
  // site window
  { at: SHOTS.hero.from + 24, src: 'air-woosh-deep', volume: 0.38, tail: 40, note: 'pull-out reveals the browser' },
  { at: heroClick(0), src: 'switch-click-quick', volume: 0.75, tail: 10, note: 'Shuffle click 1' },
  { at: heroClick(0) + 10, src: 'paper-move-quick', volume: 0.38, tail: 16, note: 'outfit reels spin 1' },
  { at: heroClick(1), src: 'switch-click-quick', volume: 0.72, tail: 10, note: 'Shuffle click 2' },
  { at: heroClick(1) + 10, src: 'paper-move-quick', volume: 0.34, tail: 16, note: 'outfit reels spin 2' },
  { at: SHOTS.flav.from - 6, src: 'sweep-fast-small', volume: 0.38, tail: 14, note: 'scroll to flavours' },
  { at: SHOTS.rail.from - 6, src: 'sweep-fast-small', volume: 0.38, tail: 14, note: 'scroll to rail' },
  { at: bf(48), src: 'riser-cine', volume: 0.36, tail: 4, note: 'swell into the drop' },
  // the drop — big slam #1
  { at: bf(48), src: 'impact-cine-big', volume: 0.7, tail: 60, note: 'DROP: Blueberry' },
  ...[50, 52, 54].map((v, i) => ({
    at: bf(v) + 3,
    src: i % 2 ? 'whoosh-fast' : 'wind-swoosh-short',
    volume: 0.38 - i * 0.04,
    tail: 16,
    note: `flavour wipe ${i + 2}`,
  })),
  // counter
  { at: SHOTS.counter.from + 12, src: 'transition-soft', volume: 0.38, tail: 20, note: 'window swings in' },
  // till / reviews
  { at: SHOTS.till.from + 12, src: 'paper-slide', volume: 0.42, tail: 20, note: 'receipts slide in' },
  { at: SHOTS.till.from + 40, src: 'sparkle-touch', volume: 0.32, tail: 30, note: 'five stars' },
  // mobile + services
  { at: SHOTS.mobile.from + 14, src: 'whoosh-big', volume: 0.34, tail: 24, note: 'phone rises' },
  ...[2, 4, 6, 8].map((v, i) => ({
    at: bf(76 + v),
    src: i % 2 ? 'switch-tap' : 'liquid-bubble',
    volume: 0.42 - i * 0.04,
    tail: 18,
    note: `service card ${i + 1}`,
  })),
  // outro — swell → impact (big slam #2, mix peak) → sparkle
  { at: bf(92), src: 'riser-cine', volume: 0.34, tail: 4, note: 'collection lands, swell' },
  { at: bf(92), src: 'impact-cine-big', volume: 0.85, tail: 70, note: 'wordmark slam (peak)' },
  { at: bf(93) + 10, src: 'sparkle', volume: 0.42, tail: 50, note: 'url pill' },
  // sign-off
  { at: SHOTS.sign.from + 28, src: 'shimmer-sparkle-sweep', volume: 0.26, tail: 50, note: 'agency sign-off' },
];
