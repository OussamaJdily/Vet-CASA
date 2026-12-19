import React from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { C, EASE, F } from '../theme';
import { FONT_DATA } from '../fonts-data';

// ---------- fonts (real brand fonts: Clash Display + Satoshi from Fontshare, Alexandria for Arabic)
const FONT_FILES: [string, string, string][] = [
  ['Clash Display', '600', 'ClashDisplay-600'],
  ['Clash Display', '700', 'ClashDisplay-700'],
  ['Satoshi', '400', 'Satoshi-400'],
  ['Satoshi', '500', 'Satoshi-500'],
  ['Satoshi', '700', 'Satoshi-700'],
  ['Alexandria', '400', 'Alexandria-400'],
  ['Alexandria', '500', 'Alexandria-500'],
  ['Alexandria', '600', 'Alexandria-600'],
  ['Alexandria', '700', 'Alexandria-700'],
  ['Alexandria', '800', 'Alexandria-800'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('fonts', { timeoutInMilliseconds: 120000 });
  Promise.all(
    FONT_FILES.map(([fam, w, file]) => {
      const bin = atob(FONT_DATA[file]);
      const buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      const ff = new FontFace(fam, buf.buffer, { weight: w });
      document.fonts.add(ff);
      return ff.load();
    }),
  )
    .then(() => continueRender(h))
    .catch((e) => {
      console.error(e);
      continueRender(h);
    });
}

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** 0..1 progress between two frames with easing */
export const prog = (f: number, a: number, b: number, ease = EASE.out) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });

// ---------- bilingual lower-third: French left (LTR), Arabic right (RTL)
export const Caption: React.FC<{
  fr: string;
  ar: string;
  kicker?: string;
  dur: number;
  delay?: number;
  dark?: boolean;
}> = ({ fr, ar, kicker, dur, delay = 6, dark }) => {
  const f = useCurrentFrame();
  const inP = prog(f, delay, delay + 20);
  const inA = prog(f, delay + 5, delay + 25);
  const out = interpolate(f, [dur - 9, dur - 1], [1, 0], { ...clamp, easing: EASE.in });
  const col = dark ? C.cream : C.ink;
  const line = (p: number): React.CSSProperties => ({
    transform: `translateY(${(1 - p) * 110}%)`,
    display: 'block',
  });
  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 120, bottom: 64, color: col }}>
        {kicker ? (
          <div style={{ overflow: 'hidden', marginBottom: 6 }}>
            <span
              style={{
                ...line(inP),
                fontFamily: F.body,
                fontWeight: 500,
                fontSize: 32,
                letterSpacing: 0.4,
                opacity: 0.62,
              }}
            >
              {kicker}
            </span>
          </div>
        ) : null}
        <div style={{ overflow: 'hidden', paddingBottom: 6 }}>
          <span style={{ ...line(inP), fontFamily: F.display, fontWeight: 600, fontSize: 64, letterSpacing: -0.5, lineHeight: 1.08 }}>
            {fr}
          </span>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 120, bottom: 64, color: col, direction: 'rtl', textAlign: 'right' }}>
        <div style={{ overflow: 'hidden', paddingBottom: 10, paddingTop: 6 }}>
          <span style={{ ...line(inA), fontFamily: F.arabic, fontWeight: 600, fontSize: 58, lineHeight: 1.25 }}>{ar}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- browser window chrome around real footage
export const BrowserWindow: React.FC<{
  width: number;
  children: React.ReactNode;
  url?: string;
  style?: React.CSSProperties;
}> = ({ width, children, url = 'scoop-casablanca.vercel.app', style }) => {
  const s = width / 1920;
  const bar = 64 * s;
  return (
    <div
      style={{
        width,
        borderRadius: 28 * s,
        overflow: 'hidden',
        background: '#FBF8F3',
        boxShadow: `0 ${60 * s}px ${120 * s}px rgba(23,20,15,0.20), 0 ${10 * s}px ${30 * s}px rgba(23,20,15,0.10)`,
        ...style,
      }}
    >
      <div
        style={{
          height: bar,
          display: 'flex',
          alignItems: 'center',
          padding: `0 ${28 * s}px`,
          borderBottom: '1px solid rgba(23,20,15,0.06)',
          position: 'relative',
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ width: 18 * s, height: 18 * s, borderRadius: 99, background: '#E4DDD1', marginRight: 12 * s }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            height: 40 * s,
            padding: `0 ${26 * s}px`,
            borderRadius: 99,
            background: '#F1ECE3',
            display: 'flex',
            alignItems: 'center',
            gap: 12 * s,
            fontFamily: F.body,
            fontWeight: 500,
            fontSize: 24 * s,
            color: C.inkSoft,
          }}
        >
          <svg width={18 * s} height={20 * s} viewBox="0 0 18 20">
            <rect x="2" y="8.5" width="14" height="10" rx="2.5" fill={C.inkSoft} />
            <path d="M5 9V6a4 4 0 0 1 8 0v3" stroke={C.inkSoft} strokeWidth="2" fill="none" />
          </svg>
          {url}
        </div>
      </div>
      <div style={{ width, height: (width * 9) / 16, position: 'relative', overflow: 'hidden' }}>{children}</div>
    </div>
  );
};

// ---------- pointer cursor with press + ripple
export const Cursor: React.FC<{ x: number; y: number; press?: number; scale?: number }> = ({
  x,
  y,
  press = 0,
  scale = 1,
}) => {
  const ring = press > 0 && press < 1;
  return (
    <div style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
      {ring ? (
        <div
          style={{
            position: 'absolute',
            left: -40 * scale * press,
            top: -40 * scale * press,
            width: 80 * scale * press,
            height: 80 * scale * press,
            borderRadius: 999,
            border: `${3 * scale}px solid ${C.ink}`,
            opacity: 1 - press,
          }}
        />
      ) : null}
      <svg
        width={34 * scale}
        height={44 * scale}
        viewBox="0 0 34 44"
        style={{
          position: 'absolute',
          left: -4 * scale,
          top: -2 * scale,
          transform: `scale(${1 - 0.14 * Math.sin(Math.PI * Math.min(1, press * 2.5))})`,
          transformOrigin: '4px 2px',
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))',
        }}
      >
        <path d="M4 2 L4 34 L12 26.5 L17.5 39 L23 36.6 L17.6 24.4 L29 24.4 Z" fill={C.ink} stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// ---------- phone frame
export const Phone: React.FC<{ width: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  width,
  children,
  style,
}) => {
  const bezel = width * 0.035;
  const inner = width - bezel * 2;
  const innerH = (inner * 844) / 390;
  return (
    <div
      style={{
        width,
        height: innerH + bezel * 2,
        borderRadius: width * 0.15,
        background: '#121110',
        padding: bezel,
        boxShadow: '0 70px 120px rgba(23,20,15,0.28), 0 12px 30px rgba(23,20,15,0.16), inset 0 0 0 2px #2c2a27',
        ...style,
      }}
    >
      <div
        style={{
          width: inner,
          height: innerH,
          borderRadius: width * 0.12,
          overflow: 'hidden',
          position: 'relative',
          background: C.cream,
        }}
      >
        {children}
        <div
          style={{
            position: 'absolute',
            top: inner * 0.03,
            left: '50%',
            transform: 'translateX(-50%)',
            width: inner * 0.3,
            height: inner * 0.085,
            borderRadius: 99,
            background: '#0b0a09',
          }}
        />
      </div>
    </div>
  );
};

export const Fill: React.FC<{ color: string; children?: React.ReactNode }> = ({ color, children }) => (
  <AbsoluteFill style={{ background: color }}>{children}</AbsoluteFill>
);
