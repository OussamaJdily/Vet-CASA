// Cursor / click metadata recorded during capture (footage pixel space, 60 fps frames).
export type Meta = {
  clicks: { f: number; x: number; y: number; label?: string }[];
  cursor: { f: number; x: number; y: number }[];
  vp: { width: number; height: number };
};

/** comp-local frame -> footage frame for a 60 fps clip played at `rate` in a 30 fps comp */
export const toFootage = (localFrame: number, rate: number) => localFrame * 2 * rate;
/** footage frame -> comp-local frame */
export const toLocal = (footageFrame: number, rate: number) => footageFrame / (2 * rate);

/** piecewise-linear path through keyframes [frame, x, y] with smoothstep easing per leg */
export const pathAt = (keys: [number, number, number][], f: number) => {
  if (f <= keys[0][0]) return { x: keys[0][1], y: keys[0][2] };
  for (let i = 1; i < keys.length; i++) {
    const [f1, x1, y1] = keys[i];
    const [f0, x0, y0] = keys[i - 1];
    if (f <= f1) {
      const t = (f - f0) / Math.max(1, f1 - f0);
      const e = t * t * (3 - 2 * t);
      return { x: x0 + (x1 - x0) * e, y: y0 + (y1 - y0) * e };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2] };
};

/** recorded hover trail */
export const trailAt = (meta: Meta, ff: number) => {
  const c = meta.cursor;
  if (!c.length) return null;
  let last = c[0];
  for (const p of c) {
    if (p.f <= ff) last = p;
    else break;
  }
  return { x: last.x, y: last.y };
};

/** 0..1 ripple progress after the most recent click (in comp frames) */
export const pressAt = (clickLocalFrames: number[], f: number, len = 14) => {
  for (const c of clickLocalFrames) if (f >= c && f < c + len) return (f - c) / len;
  return 0;
};
