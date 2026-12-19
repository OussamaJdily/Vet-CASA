import { Easing } from 'remotion';

// Design tokens lifted from the live Scoop site (computed styles + sampled swatches).
export const C = {
  cream: '#F7F3EC',
  creamDeep: '#EFE8DC',
  ink: '#17140F',
  inkSoft: '#5B554C',
  white: '#FFFFFF',
  pistachio: '#D6E4BC',
  lemon: '#F4E6A4',
  blueberry: '#C9D1F3',
  strawberry: '#F6C9CE',
  apricot: '#F8D3B5',
};

export const FLAVOURS = [C.pistachio, C.strawberry, C.lemon, C.blueberry, C.apricot];

export const F = {
  display: '"Clash Display", Satoshi, sans-serif',
  body: 'Satoshi, system-ui, sans-serif',
  arabic: 'Alexandria, "Clash Display", sans-serif',
};

// Motion voice: playful-premium fashion. One easing family for the whole film.
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // entrances, camera settles
  inOut: Easing.bezier(0.65, 0, 0.35, 1), // camera moves, wipes
  land: Easing.bezier(0.34, 1.56, 0.64, 1), // things that land (overshoot 1.08)
  in: Easing.bezier(0.5, 0, 0.75, 0),
};
