import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { BrowserWindow, clamp, Cursor, prog } from '../components/ui';
import { Meta, pathAt, pressAt, trailAt } from '../components/footage';
import { Blur, Letters, Whip, Words } from './fx';
import { lb, len } from './timeline';
import flavMeta from '../../public/footage/flav.json';

// Real captured footage of the live store, framed as a browser window with an
// editorial type column beside it (window left / type right, mirrored for the counter).
const W = 1120;
const S = W / 1920;
const BAR = 64 * S;
const H = BAR + (W * 9) / 16;
const TOP = (1080 - H) / 2;

const Column: React.FC<{
  f: number;
  at: number;
  x: number;
  title: string[];
  fr: string;
  ar: string;
  pulse?: number;
}> = ({ f, at, x, title, fr, ar, pulse }) => {
  const bump = pulse !== undefined ? interpolate(f, [pulse, pulse + 3, pulse + 12], [1, 1.07, 1], clamp) : 1;
  const rule = prog(f, at + 8, at + 22, EASE.inOut);
  return (
    <div style={{ position: 'absolute', left: x, top: 0, height: 1080, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: C.ink }}>
      <div style={{ transform: `scale(${bump})`, transformOrigin: 'left center' }}>
        {title.map((t, j) => (
          <div key={j} style={{ overflow: 'hidden', padding: '4px 16px 12px 6px', margin: '-4px 0 -12px' }}>
            <Letters text={t} f={f} at={at + j * 4} rot={6} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 112, letterSpacing: -3.5, lineHeight: 1 }} />
          </div>
        ))}
      </div>
      <div style={{ width: 120 * rule, height: 6, borderRadius: 9, background: C.ink, margin: '30px 0 28px 6px' }} />
      <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 42, marginLeft: 4 }}>
        <Words text={fr} f={f} at={at + 12} stagger={2} />
      </div>
      <div style={{ fontFamily: F.arabic, fontWeight: 600, fontSize: 42, marginTop: 14, marginLeft: 4, color: C.inkSoft }}>
        <Words text={ar} f={f} at={at + 16} stagger={2} rtl />
      </div>
    </div>
  );
};

/** Window on a soft flavour glow, gentle 3D swing, optional push-in camera. */
const Stage: React.FC<{
  f: number;
  side: 'left' | 'right';
  glow: string;
  push?: [number, number, number, number]; // from, to, ox, oy (content px)
  children: React.ReactNode;
}> = ({ f, side, glow, push, children }) => {
  const left = side === 'left' ? 96 : 1920 - 96 - W;
  const swing = interpolate(f, [0, 90], [side === 'left' ? 9 : -9, side === 'left' ? 3 : -3], clamp);
  let s = 1 + 0.025 * prog(f, 0, 120, EASE.inOut);
  let ox = W / 2;
  let oy = H / 2;
  let blur = 0;
  if (push) {
    const [a, b, px, py] = push;
    const q = prog(f, a, b, EASE.in);
    s *= 1 + 1.6 * q;
    ox = px;
    oy = py;
    blur = Math.max(0, (q - 0.55) * 22);
  }
  return (
    <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: left + W / 2 - 820,
          top: 540 - 560,
          width: 1640,
          height: 1120,
          borderRadius: 9999,
          background: `radial-gradient(closest-side, ${glow}, rgba(247,243,236,0))`,
        }}
      />
      <div style={{ position: 'absolute', left, top: TOP, perspective: 2400 }}>
        <Blur x={blur} y={blur} style={{}}>
          <div
            style={{
              transformOrigin: `${ox}px ${oy}px`,
              transform: `rotateY(${swing}deg) scale(${s})`,
            }}
          >
            <BrowserWindow width={W} url="Scoop · Casablanca">
              {children}
            </BrowserWindow>
          </div>
        </Blur>
      </div>
    </AbsoluteFill>
  );
};

const Overlay: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, transform: `scale(${S})`, transformOrigin: '0 0' }}>{children}</div>
);

// ---------------------------------------------------------------- SITE (Shuffle)
export const Site: React.FC = () => {
  const f = useCurrentFrame();
  const click = 44; // lands on beat 10.5
  const heroFrom = click - 25; // footage click is at its frame 50 (60 fps)
  const cur = pathAt(
    [
      [8, 1500, 980],
      [click - 6, 103, 1032],
      [click + 10, 103, 1032],
      [click + 40, 760, 940],
    ],
    f,
  );
  return (
    <Whip f={f} axis="y" inAt={0} len={10}>
      <Stage f={f} side="left" glow={C.strawberry} push={[86, len('site'), 560, 330]}>
        <Img src={staticFile('footage/hero-poster.jpg')} style={{ position: 'absolute', width: '100%', height: '100%' }} />
        <Sequence from={heroFrom} layout="none">
          <OffthreadVideo src={staticFile('footage/hero.mp4')} muted style={{ position: 'absolute', width: '100%', height: '100%' }} />
        </Sequence>
        <Overlay>{f > 6 && f < 92 ? <Cursor x={cur.x} y={cur.y} press={pressAt([click], f, 16)} scale={1.5} /> : null}</Overlay>
      </Stage>
      <Column f={f} at={14} x={1300} title={['Shuffle.']} fr="Le look est servi." ar="اضغطوا… والإطلالة جاهزة" pulse={click} />
    </Whip>
  );
};

// ---------------------------------------------------------------- FLAVOURS (speed-ramped hover)
const FLAV_RATE = 2;
const FLAV_SKIP = 6; // comp frames skipped at the head of the clip
export const Flav: React.FC = () => {
  const f = useCurrentFrame();
  const out = len('flav') - 12;
  const t = trailAt(flavMeta as Meta, (f + FLAV_SKIP) * 2 * FLAV_RATE);
  return (
    <Whip f={f} axis="x" inAt={0} outAt={out}>
      <Stage f={f} side="left" glow={C.pistachio}>
        <Sequence from={-FLAV_SKIP} layout="none">
          <OffthreadVideo src={staticFile('footage/flav.mp4')} playbackRate={FLAV_RATE} muted style={{ width: '100%', height: '100%' }} />
        </Sequence>
        <Overlay>{t ? <Cursor x={t.x} y={t.y} scale={1.5} /> : null}</Overlay>
      </Stage>
      <Column f={f} at={8} x={1300} title={['Votre', 'parfum.']} fr="Une couleur, un style." ar="اختاروا نكهتكم" />
    </Whip>
  );
};

// ---------------------------------------------------------------- COUNTER (look switcher)
const CT_RATE = 1.4;
const CT_FROM = -21; // footage frame 60 at local 0
export const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const out = len('counter') - 12;
  const toL = (ff: number) => ff / (2 * CT_RATE) + CT_FROM;
  const clicks = [toL(120), toL(200)];
  const cur = pathAt(
    [
      [0, 1700, 1000],
      [clicks[0] - 5, 1104, 740],
      [clicks[0] + 6, 1104, 740],
      [clicks[1] - 5, 1256, 740],
      [clicks[1] + 8, 1256, 740],
      [out, 1650, 960],
    ],
    f,
  );
  return (
    <Whip f={f} axis="x" inAt={0}>
      <Whip f={f} axis="y" outAt={out}>
        <Stage f={f} side="right" glow={C.lemon}>
          <Sequence from={CT_FROM} layout="none">
            <OffthreadVideo src={staticFile('footage/counter.mp4')} playbackRate={CT_RATE} muted style={{ width: '100%', height: '100%' }} />
          </Sequence>
          <Overlay>
            <Cursor x={cur.x} y={cur.y} press={pressAt(clicks, f, 14)} scale={1.5} />
          </Overlay>
        </Stage>
        <Column f={f} at={8} x={112} title={['Le look', 'entier.']} fr="En un seul panier." ar="الإطلالة كاملة في السلة" />
      </Whip>
    </Whip>
  );
};
export const COUNTER_CLICKS = [120, 200].map((ff) => ff / (2 * CT_RATE) + CT_FROM);
export const SITE_CLICK = 44;
