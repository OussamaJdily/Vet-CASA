import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import L2 from '../public/clips/L2.json';
import L3 from '../public/clips/L3.json';
import P3 from '../public/clips/P3.json';

/* 124 BPM @ 30fps */
const BEAT = (60 / 124) * 30;
export const bf = (n: number) => Math.round(n * BEAT);
export const TOTAL2 = bf(58);

export const CREAM = '#F6F4F1';
export const BROWN = '#2B2724';
export const INK = '#0B0B0B';
export const OR = '#F0AD73'; // client accent (Barbor)
export const F = 'Instrument Sans, Helvetica Neue, Arial, sans-serif';
export const DOTS = {blue: '#3F5BD9', yellow: '#F5B335', green: '#2FA37F', red: '#F0643F'};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.2, 1);
export const slam = (f: number, at = 0, d = 9) => interpolate(f, [at, at + d], [0, 1], {easing: out, ...clamp});

export const FontCss = () => (
  <style>{`@font-face{font-family:'Instrument Sans';src:url(${staticFile('fonts/instrument.woff2')}) format('woff2');font-weight:400 700}`}</style>
);

export const Grain: React.FC<{o?: number}> = ({o = 0.09}) => {
  const f = useCurrentFrame();
  const j = (f * 37) % 211;
  return <AbsoluteFill style={{backgroundImage: `url(${staticFile('img/noise.png')})`, backgroundPosition: `${j}px ${(j * 3) % 199}px`, opacity: o, mixBlendMode: 'overlay', pointerEvents: 'none'}} />;
};

/* ───────── Kreavik mark (4 dots) + wordmark ───────── */
export const Mark: React.FC<{size: number; f: number; at?: number; spin?: boolean}> = ({size, f, at = 0, spin}) => {
  const pos = [
    {c: DOTS.blue, x: 0, y: -1},
    {c: DOTS.yellow, x: 1, y: 0},
    {c: DOTS.green, x: 0, y: 1},
    {c: DOTS.red, x: -1, y: 0},
  ];
  const r = size * 0.1875 * 2; // dot diameter relative to 64 viewBox (r=12 → d=24/64)
  const step = size * 0.28125; // 18/64
  const rot = spin ? interpolate(f, [at, at + 40], [-90, 0], {easing: inOut, ...clamp}) : 0;
  return (
    <div style={{position: 'relative', width: size, height: size, transform: `rotate(${rot}deg)`}}>
      {pos.map((p, i) => {
        const s = spring({frame: f - at - i * 3, fps: 30, config: {damping: 11, stiffness: 160, mass: 0.7}});
        return (
          <div key={i} style={{position: 'absolute', left: size / 2 - r / 2 + p.x * step * s, top: size / 2 - r / 2 + p.y * step * s, width: r, height: r, borderRadius: '50%', background: p.c, transform: `scale(${s})`}} />
        );
      })}
    </div>
  );
};

export const Lockup: React.FC<{at?: number; scale?: number; tag?: string; sub?: string; textColor?: string}> = ({at = 0, scale = 1, tag, sub, textColor = BROWN}) => {
  const f = useCurrentFrame();
  const word = 'Kreavik'.split('');
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})`}}>
      <Mark size={230} f={f} at={at} spin />
      <div style={{display: 'flex', marginTop: 56, overflow: 'hidden', paddingBottom: 30}}>
        {word.map((c, i) => {
          const p = interpolate(f, [at + 14 + i * 2, at + 30 + i * 2], [0, 1], {easing: out, ...clamp});
          return <span key={i} style={{display: 'inline-block', fontFamily: F, fontWeight: 500, fontSize: 250, letterSpacing: -10, lineHeight: 1, color: textColor, transform: `translateY(${(1 - p) * 120}%)`}}>{c}</span>;
        })}
      </div>
      {tag && <div style={{marginTop: 18, fontFamily: F, fontWeight: 500, fontSize: 52, color: textColor, opacity: slam(f, at + 38, 12), transform: `translateY(${(1 - slam(f, at + 38, 12)) * 24}px)`}}>{tag}</div>}
      {sub && <div style={{marginTop: 26, fontFamily: F, fontWeight: 500, fontSize: 28, letterSpacing: 7, color: textColor, opacity: 0.55 * slam(f, at + 46, 12)}}>{sub}</div>}
    </div>
  );
};

/* ───────── Scene 1 – hook (b0–b4) ───────── */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const split = f >= bf(2) && f < bf(2) + 7 ? 10 : 0;
  const Word: React.FC<{t: string; at: number; y: number; size: number; color?: string}> = ({t, at, y, size, color = CREAM}) => {
    const p = slam(f, at, 7);
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: F, fontWeight: 500, fontSize: size, letterSpacing: -6, lineHeight: 1, color, opacity: p, transform: `scale(${1.35 - 0.35 * p})`, filter: `blur(${(1 - p) * 16}px)`}}>{t}</div>
    );
  };
  return (
    <AbsoluteFill style={{background: INK}}>
      <AbsoluteFill style={{filter: split ? `drop-shadow(${split}px 0 0 rgba(255,70,70,.75)) drop-shadow(${-split}px 0 0 rgba(70,220,255,.75))` : undefined}}>
        {f < bf(2) ? (
          <>
            <Word t="THEY" at={0} y={660} size={200} />
            <Word t="GOOGLED" at={2} y={860} size={196} />
            <Word t="YOU." at={4} y={1060} size={250} color={OR} />
          </>
        ) : (
          <>
            <Word t="THEN" at={bf(2)} y={720} size={250} />
            <Word t="LEFT." at={bf(2) + 2} y={960} size={330} color={OR} />
          </>
        )}
      </AbsoluteFill>
      <Grain o={0.14} />
    </AbsoluteFill>
  );
};

/* ───────── Scene 2 – Kreavik intro (b4–b8) ───────── */
const Intro: React.FC = () => (
  <AbsoluteFill style={{background: CREAM, alignItems: 'center', justifyContent: 'center'}}>
    <Lockup at={2} tag="Websites that fill chairs." />
    <Grain o={0.07} />
  </AbsoluteFill>
);

/* ───────── real-footage window helpers ───────── */
export type Ev = {t: number; type: string; x: number; y: number; ms?: number};
const cursorAt = (evs: Ev[], t: number) => {
  const moves = evs.filter((e) => e.type === 'move');
  if (!moves.length || t < moves[0].t) return null;
  let i = 0;
  while (i + 1 < moves.length && moves[i + 1].t <= t) i++;
  const e = moves[i];
  const prev = moves[i - 1] ?? e;
  const k = e.ms ? Math.min(1, (t - e.t) / (e.ms / 1000)) : 1;
  return {x: prev.x + (e.x - prev.x) * k, y: prev.y + (e.y - prev.y) * k};
};

const Cursor: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <svg width={34 * s} height={34 * s} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, filter: 'drop-shadow(0 3px 5px rgba(0,0,0,.5))'}}>
    <path d="M5 2 L5 19 L9.4 15 L12.2 21.5 L14.8 20.4 L12 14 L18 14 Z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const Label: React.FC<{idx: number; text: string; light?: boolean}> = ({idx, text, light}) => {
  const f = useCurrentFrame();
  const p = slam(f, 6, 11);
  return (
    <div style={{position: 'absolute', left: 80, bottom: 150, color: light ? BROWN : CREAM, fontFamily: F, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 28, letterSpacing: 6, opacity: 0.6, marginBottom: 14}}>
        <span>{String(idx).padStart(2, '0')}</span>
        <span style={{width: 70 * p, height: 3, background: OR, display: 'inline-block'}} />
      </div>
      <div style={{fontWeight: 500, fontSize: 86, letterSpacing: -3, lineHeight: 1}}>{text}</div>
    </div>
  );
};

export const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 76, left: 80, display: 'flex', alignItems: 'center', gap: 16, opacity: slam(f, 4, 10)}}>
      <Mark size={44} f={999} />
      <span style={{fontFamily: F, fontWeight: 500, fontSize: 34, color: CREAM, letterSpacing: -1}}>Kreavik</span>
    </div>
  );
};

/* shot wrapper with whip-pan in/out */
const Whip: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 6], [1, 0], {easing: out, ...clamp});
  const b = interpolate(f, [dur - 6, dur], [0, 1], {easing: Easing.bezier(0.7, 0, 0.9, 0.5), ...clamp});
  const x = a * 1300 - b * 1300;
  const blur = (a + b) * 26;
  return <AbsoluteFill style={{transform: `translateX(${x}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>{children}</AbsoluteFill>;
};

export type ShotP = {file: string; from: number; dur: number; kind: 'lap' | 'ph'; label: string; idx: number; evs?: Ev[]; push?: number};
export const Shot: React.FC<ShotP> = ({file, from, dur, kind, label, idx, evs = [], push = 0.07}) => {
  const f = useCurrentFrame();
  const t = from + f / 30;
  const src = staticFile(`clips/${file}.mp4`);
  const sc = 1 + interpolate(f, [0, dur], [0, push]);
  const W = kind === 'lap' ? 1040 : 500;
  const H = kind === 'lap' ? 650 : Math.round(500 * (844 / 390));
  const top = kind === 'lap' ? 520 : 300;
  const k = W / (kind === 'lap' ? 1440 : 390);
  const cur = kind === 'lap' ? cursorAt(evs, t) : null;
  const taps = evs.filter((e) => e.type === 'tap');
  return (
    <Whip dur={dur}>
      <AbsoluteFill style={{background: INK}}>
        <OffthreadVideo src={src} startFrom={Math.round(from * 30)} muted style={{position: 'absolute', width: '170%', height: '120%', left: '-35%', top: '-10%', objectFit: 'cover', filter: 'blur(60px) brightness(0.38) saturate(1.2)'}} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 30%, rgba(0,0,0,.55) 100%)'}} />
        <div style={{position: 'absolute', left: (1080 - W) / 2, top, width: W, height: H, transform: `scale(${sc})`, transformOrigin: '50% 40%'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: kind === 'lap' ? 20 : 46, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.65), 0 0 0 1.5px rgba(255,255,255,.12)', background: '#000'}}>
            <OffthreadVideo src={src} startFrom={Math.round(from * 30)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
          {cur && <Cursor x={cur.x * k} y={cur.y * k} s={1.15} />}
          {taps.map((e, i) => {
            const d = f - Math.round((e.t - from) * 30);
            if (d < 0 || d > 18) return null;
            const p = d / 18;
            const R = 26 + p * 70;
            return <div key={i} style={{position: 'absolute', left: e.x * k - R, top: e.y * k - R, width: R * 2, height: R * 2, borderRadius: '50%', border: `4px solid rgba(240,173,115,${1 - p})`, background: `rgba(240,173,115,${0.28 * (1 - p)})`}} />;
          })}
        </div>
        <Brand />
        <Label idx={idx} text={label} />
        <Grain o={0.06} />
      </AbsoluteFill>
    </Whip>
  );
};

/* duo: real laptop + real phone, same section */
export const Duo: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const sc = 1 + interpolate(f, [0, dur], [0, 0.05]);
  const pIn = slam(f, 5, 16);
  return (
    <Whip dur={dur}>
      <AbsoluteFill style={{background: INK}}>
        <OffthreadVideo src={staticFile('clips/L4.mp4')} startFrom={45} muted style={{position: 'absolute', width: '170%', height: '120%', left: '-35%', top: '-10%', objectFit: 'cover', filter: 'blur(60px) brightness(0.38) saturate(1.2)'}} />
        <div style={{position: 'absolute', left: 40, top: 470, width: 1000, height: 625, transform: `scale(${sc})`, borderRadius: 20, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.65), 0 0 0 1.5px rgba(255,255,255,.12)'}}>
          <OffthreadVideo src={staticFile('clips/L4.mp4')} startFrom={45} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div style={{position: 'absolute', left: 560, top: 780 + (1 - pIn) * 700, width: 380, height: Math.round(380 * (844 / 390)), borderRadius: 40, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.75), 0 0 0 1.5px rgba(255,255,255,.18)', opacity: pIn}}>
          <OffthreadVideo src={staticFile('clips/P4.mp4')} startFrom={50} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <Brand />
        <Label idx={7} text="Sharp on every screen" />
        <Grain o={0.06} />
      </AbsoluteFill>
    </Whip>
  );
};

/* closing line (b49–b52) */
const Line: React.FC = () => {
  const f = useCurrentFrame();
  const a = slam(f, 0, 9);
  const b = slam(f, 6, 9);
  return (
    <AbsoluteFill style={{background: INK, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 190, letterSpacing: -8, lineHeight: 1, color: CREAM, textAlign: 'center'}}>
        <div style={{opacity: a, transform: `translateY(${(1 - a) * 60}px)`}}>Your shop.</div>
        <div style={{opacity: b, transform: `translateY(${(1 - b) * 60}px)`, color: OR}}>Next.</div>
      </div>
      <Grain o={0.12} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <AbsoluteFill style={{background: CREAM, alignItems: 'center', justifyContent: 'center'}}>
    <Lockup at={2} sub="DESIGN & ENGINEERING STUDIO · CASABLANCA" />
    <Grain o={0.07} />
  </AbsoluteFill>
);

/* flash on downbeats */
export const Flash: React.FC<{at: number; color?: string; d?: number}> = ({at, color = '#fff', d = 6}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: color, opacity: interpolate(f, [at - 1, at, at + d], [0, 0.9, 0], clamp), pointerEvents: 'none'}} />;
};

export const Sfx: React.FC<{at: number; file: string; vol?: number; from?: number}> = ({at, file, vol = 0.8, from = 0}) => (
  <Sequence from={Math.max(0, at)}>
    <Audio src={staticFile(`audio/${file}.mp3`)} volume={vol} startFrom={from} />
  </Sequence>
);

/* shot list (beat-locked) */
const SHOTS: {b0: number; b1: number; p: ShotP}[] = [
  {b0: 8, b1: 12, p: {file: 'L1', from: 0.25, dur: bf(4), kind: 'lap', label: 'First impression', idx: 1}},
  {b0: 12, b1: 17, p: {file: 'L2', from: 0.55, dur: bf(5), kind: 'lap', label: 'Services, clear', idx: 2, evs: L2.ev as Ev[], push: 0.09}},
  {b0: 17, b1: 21, p: {file: 'L3', from: 0.45, dur: bf(4), kind: 'lap', label: 'Prices, upfront', idx: 3, evs: L3.ev as Ev[]}},
  {b0: 21, b1: 25, p: {file: 'P2', from: 0.45, dur: bf(4), kind: 'ph', label: 'Meet your barber', idx: 4}},
  {b0: 25, b1: 29, p: {file: 'L4', from: 0.4, dur: bf(4), kind: 'lap', label: 'The work speaks', idx: 5}},
  {b0: 29, b1: 43, p: {file: 'P3', from: 1.1, dur: bf(14), kind: 'ph', label: 'Book in seconds', idx: 6, evs: P3.ev as Ev[], push: 0.04}},
];

export const Promo2: React.FC<{bgm: boolean}> = ({bgm}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const vol = interpolate(f, [0, 8, bf(49), bf(50), bf(52), bf(54), durationInFrames - 2], [0, 0.85, 0.85, 0.55, 0.55, 0.85, 0], clamp);
  const taps = (P3.ev as Ev[]).filter((e) => e.type === 'tap');
  return (
    <AbsoluteFill style={{background: INK}}>
      <FontCss />
      <Sequence from={0} durationInFrames={bf(4)}><Hook /></Sequence>
      <Sequence from={bf(4)} durationInFrames={bf(4)}><Intro /></Sequence>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={bf(s.b0) - 3} durationInFrames={bf(s.b1) - bf(s.b0) + 6}>
          <Shot {...s.p} dur={bf(s.b1) - bf(s.b0) + 6} />
        </Sequence>
      ))}
      <Sequence from={bf(43) - 3} durationInFrames={bf(6) + 6}><Duo dur={bf(6) + 6} /></Sequence>
      <Sequence from={bf(49)} durationInFrames={bf(3)}><Line /></Sequence>
      <Sequence from={bf(52)} durationInFrames={bf(6)}><Outro /></Sequence>

      <Flash at={bf(4)} color={CREAM} d={8} />
      <Flash at={bf(52)} color={CREAM} d={8} />

      {bgm && <Audio src={staticFile('audio/bgm.mp3')} volume={vol} />}
      {/* sound design */}
      <Sfx at={0} file="hit" vol={0.9} />
      <Sfx at={bf(2)} file="hit" vol={0.9} />
      <Sfx at={0} file="riser" vol={0.55} from={88} />
      <Sfx at={bf(4)} file="impact" vol={0.8} />
      {[8, 12, 17, 21, 25, 29, 43, 49].map((b) => (
        <Sfx key={b} at={bf(b) - 5} file={b % 2 ? 'whoosh2' : 'whoosh'} vol={0.7} />
      ))}
      <Sfx at={bf(52)} file="impact" vol={0.8} />
      {/* real UI taps in the booking flow */}
      {taps.map((e, i) => (
        <Sfx key={i} at={bf(29) - 3 + Math.round((e.t - 1.1) * 30) } file="uiclick" vol={0.9} />
      ))}
    </AbsoluteFill>
  );
};
