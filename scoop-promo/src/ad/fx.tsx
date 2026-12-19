import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, EASE } from '../theme';
import { prog } from '../components/ui';

// After-Effects style toolkit: directional motion blur, per-letter / per-word type
// animators, flavour-stripe wipe, whip moves, slam shake, film grain.

/** Directional gaussian blur (px) — the motion-blur look of an AE comp. */
export const Blur: React.FC<{ x?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  x = 0,
  y = 0,
  style,
  children,
}) => {
  const id = 'mb' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const on = x > 0.3 || y > 0.3;
  return (
    <>
      {on ? (
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <filter id={id} x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} />
          </filter>
        </svg>
      ) : null}
      <div style={{ ...style, filter: on ? `url(#${id})` : style?.filter }}>{children}</div>
    </>
  );
};

/** Per-letter animator (Latin only — Arabic must stay joined, use Words). */
export const Letters: React.FC<{
  text: string;
  f: number;
  at: number;
  stagger?: number;
  dur?: number;
  out?: number;
  dy?: number; // % of line height travelled
  rot?: number;
  style?: React.CSSProperties;
  letterStyle?: (i: number, p: number) => React.CSSProperties;
}> = ({ text, f, at, stagger = 1.2, dur = 11, out, dy = 105, rot = 0, style, letterStyle }) => {
  const chars = Array.from(text);
  return (
    <span style={{ display: 'inline-block', whiteSpace: 'nowrap', ...style }}>
      {chars.map((ch, i) => {
        const s = at + i * stagger;
        const p = prog(f, s, s + dur, EASE.land);
        const lin = prog(f, s, s + dur * 0.6, EASE.out);
        let ty = (1 - p) * dy;
        let op = Math.min(1, lin * 1.6);
        let r = (1 - p) * rot;
        let b = (1 - lin) * 10;
        if (out !== undefined) {
          const o = out + i * stagger * 0.5;
          const q = prog(f, o, o + 7, EASE.in);
          ty -= q * dy;
          op *= 1 - q;
          b += q * 10;
          r -= q * rot * 0.5;
        }
        const extra = letterStyle ? letterStyle(i, p) : {};
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: op,
              filter: b > 0.4 ? `blur(${b.toFixed(1)}px)` : undefined,
              ...extra,
              transform: `translateY(${ty}%) rotate(${r}deg) ${extra.transform ?? ''}`,
            }}
          >
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        );
      })}
    </span>
  );
};

/** Per-word animator; works for Arabic (rtl) without breaking letter joining. */
export const Words: React.FC<{
  text: string;
  f: number;
  at: number;
  stagger?: number;
  dur?: number;
  out?: number;
  rtl?: boolean;
  style?: React.CSSProperties;
}> = ({ text, f, at, stagger = 3, dur = 12, out, rtl, style }) => {
  const words = text.split(' ');
  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: rtl ? 'row-reverse' : 'row',
        gap: '0.28em',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {words.map((w, i) => {
        const s = at + i * stagger;
        const p = prog(f, s, s + dur, EASE.out);
        let ty = (1 - p) * 110;
        let op = 1;
        if (out !== undefined) {
          const q = prog(f, out + i, out + i + 7, EASE.in);
          ty -= q * 110;
          op = 1 - q;
        }
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.12em 0 0.2em', margin: '-0.12em 0 -0.2em' }}>
            <span style={{ display: 'inline-block', transform: `translateY(${ty}%)`, opacity: op, direction: rtl ? 'rtl' : 'ltr' }}>{w}</span>
          </span>
        );
      })}
    </span>
  );
};

/** Five flavour bands sweep across and fully cover the frame at `c`, then clear. */
export const StripeWipe: React.FC<{ c: number }> = ({ c }) => {
  const f = useCurrentFrame();
  if (f < c - 14 || f > c + 18) return null;
  const cols = [C.pistachio, C.strawberry, C.lemon, C.blueberry, C.apricot];
  const H = 1080 / 5;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 50 }}>
      {cols.map((col, i) => {
        const s = c - 12 + i * 1.4;
        const pin = prog(f, s, c, EASE.inOut);
        const o = c + 1 + i * 1.4;
        const pout = prog(f, o, o + 11, EASE.inOut);
        const x = -2600 * (1 - pin) + 2600 * pout;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: -340,
              top: i * H - 2,
              width: 2600,
              height: H + 4,
              background: col,
              transform: `translateX(${x}px) skewX(-18deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Whip move in/out along one axis with velocity-driven motion blur. */
export const Whip: React.FC<{
  f: number;
  axis: 'x' | 'y';
  inAt?: number;
  outAt?: number;
  len?: number;
  children: React.ReactNode;
}> = ({ f, axis, inAt, outAt, len = 12, children }) => {
  const D = axis === 'x' ? 1920 : 1080;
  const off = (t: number) => {
    let v = 0;
    if (inAt !== undefined) v += (1 - prog(t, inAt, inAt + len, EASE.inOut)) * D;
    if (outAt !== undefined) v -= prog(t, outAt, outAt + len, EASE.inOut) * D;
    return v;
  };
  const o = off(f);
  const vel = Math.abs(off(f + 0.5) - off(f - 0.5));
  const b = Math.min(70, vel * 0.16);
  return (
    <Blur
      x={axis === 'x' ? b : 0}
      y={axis === 'y' ? b : 0}
      style={{ position: 'absolute', inset: 0, transform: axis === 'x' ? `translateX(${o}px)` : `translateY(${o}px)` }}
    >
      {children}
    </Blur>
  );
};

/** Decaying camera shake for a slam (whole-frame — use sparingly). */
export const shake = (f: number, at: number, amp: number, len = 14) => {
  const t = f - at;
  if (t < 0 || t > len) return { x: 0, y: 0, s: 1 };
  const d = (1 - t / len) ** 2;
  return { x: Math.sin(t * 2.9) * amp * d, y: Math.cos(t * 3.7) * amp * d * 0.8, s: 1 + 0.035 * d };
};

/** Animated film grain, deterministic per frame. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'multiply', opacity, zIndex: 100 }}>
      <svg width="1920" height="1080">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={(f % 24) + 1} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.6 -0.3" />
        </filter>
        <rect width="1920" height="1080" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
