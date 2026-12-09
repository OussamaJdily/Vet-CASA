import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BROWN, CREAM, DOTS, Duo, F, Flash, FontCss, Grain, INK, Lockup, Mark, OR, Shot, Sfx, clamp, inOut, out, slam} from './Promo2';
import type {Ev, ShotP} from './Promo2';
import L2 from '../public/clips/L2.json';
import L3 from '../public/clips/L3.json';
import P3 from '../public/clips/P3.json';

const BEAT = (60 / 124) * 30;
export const bf = (n: number) => Math.round(n * BEAT);
export const TOTAL3 = bf(76);

const {blue: BLUE, yellow: YEL, green: GRN, red: RED} = DOTS;

/* ───────── helpers ───────── */
const Draw: React.FC<{d: string; at: number; len?: number; stroke?: string; w?: number; fill?: string}> = ({d, at, len = 14, stroke = BROWN, w = 6, fill = 'none'}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + len], [0, 1], {easing: inOut, ...clamp});
  return <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} fill={fill} stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
};
const pop = (f: number, at: number) => spring({frame: f - at, fps: 30, config: {damping: 12, stiffness: 170, mass: 0.7}});

/* circular wipe: scene content revealed by an expanding circle + accent ring */
const CircleIn: React.FC<{accent: string; children: React.ReactNode; cx?: number; cy?: number}> = ({accent, children, cx = 540, cy = 1000}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0, 1], {easing: Easing.bezier(0.5, 0, 0.1, 1), ...clamp});
  const r = p * 2300;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${r}px at ${cx}px ${cy}px)`}}>{children}</AbsoluteFill>
      {p < 1 && <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${18 * (1 - p) + 2}px solid ${accent}`}} />}
    </AbsoluteFill>
  );
};

const Head: React.FC<{n: number; a: string; b: string; accent: string}> = ({n, a, b, accent}) => {
  const f = useCurrentFrame();
  const Row = ({t, at, color}: {t: string; at: number; color: string}) => {
    const p = interpolate(f, [at, at + 12], [0, 1], {easing: out, ...clamp});
    return (
      <div style={{overflow: 'hidden', paddingBottom: 18}}>
        <div style={{transform: `translateY(${(1 - p) * 110}%)`, fontFamily: F, fontWeight: 500, fontSize: 196, letterSpacing: -9, lineHeight: 1, color}}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 80, top: 190}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: F, fontWeight: 500, fontSize: 30, letterSpacing: 6, color: BROWN, opacity: 0.7, marginBottom: 26}}>
        <span style={{width: 26, height: 26, borderRadius: '50%', background: accent, display: 'inline-block'}} />
        0{n} / 04
      </div>
      <Row t={a} at={3} color={BROWN} />
      <Row t={b} at={6} color={accent} />
    </div>
  );
};

const Scene: React.FC<{accent: string; n: number; a: string; b: string; children: React.ReactNode}> = ({accent, n, a, b, children}) => (
  <CircleIn accent={accent}>
    <AbsoluteFill style={{background: CREAM}}>
      <Head n={n} a={a} b={b} accent={accent} />
      <div style={{position: 'absolute', left: 90, top: 790, width: 900, height: 900, transform: 'scale(1.12)', transformOrigin: '50% 0'}}>{children}</div>
      <Grain o={0.06} />
    </AbsoluteFill>
  </CircleIn>
);

/* ───────── art 01: websites ───────── */
const ArtWeb: React.FC = () => {
  const f = useCurrentFrame();
  const float = Math.sin(f / 14) * 6;
  const cardP = (i: number) => pop(f, 26 + i * 4);
  const curX = interpolate(f, [30, 52], [820, 560], {easing: inOut, ...clamp});
  const curY = interpolate(f, [30, 52], [780, 560], {easing: inOut, ...clamp});
  const btn = pop(f, 52);
  const click = f > 54 && f < 62 ? 0.9 : 1;
  return (
    <svg width={900} height={900} viewBox="0 0 900 900" style={{transform: `translateY(${float}px)`}}>
      <Draw d="M110 160 H790 A30 30 0 0 1 820 190 V690 A30 30 0 0 1 790 720 H110 A30 30 0 0 1 80 690 V190 A30 30 0 0 1 110 160 Z" at={0} len={16} />
      <Draw d="M80 250 H820" at={8} len={10} w={4} />
      {[RED, YEL, GRN].map((c, i) => <circle key={i} cx={130 + i * 40} cy={205} r={12 * pop(f, 12 + i * 2)} fill={c} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={120} y={300 + i * 44} rx={10} height={22} width={interpolate(f, [14 + i * 3, 30 + i * 3], [0, [380, 300, 220][i]], {easing: out, ...clamp})} fill={BROWN} opacity={0.85 - i * 0.2} />)}
      <rect x={120} y={450} rx={30} width={170 * btn} height={60} fill={BLUE} transform={`translate(${(1 - click) * 20},${(1 - click) * 10}) scale(${click})`} />
      <rect x={520} y={290} rx={24} width={250 * pop(f, 16)} height={190} fill={BLUE} opacity={0.95} />
      <circle cx={645} cy={385} r={42 * pop(f, 22)} fill={CREAM} />
      {[YEL, GRN, RED].map((c, i) => (
        <rect key={i} x={120 + i * 230} y={560 + (1 - cardP(i)) * 160} rx={22} width={210} height={130} fill={c} opacity={cardP(i)} />
      ))}
      <path d={`M${curX} ${curY} l0 70 l20 -18 l16 38 l14 -7 l-16 -37 l28 0 Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={interpolate(f, [28, 34], [0, 1], clamp)} />
    </svg>
  );
};

/* ───────── art 02: ads ───────── */
const ArtAds: React.FC = () => {
  const f = useCurrentFrame();
  const bars = [170, 260, 230, 380, 520];
  const cols = [BLUE, YEL, GRN, RED, BLUE];
  return (
    <svg width={900} height={900} viewBox="0 0 900 900">
      <Draw d="M100 120 V760 H820" at={0} len={12} />
      {bars.map((h, i) => {
        const p = interpolate(f, [6 + i * 4, 22 + i * 4], [0, 1], {easing: out, ...clamp});
        return <rect key={i} x={160 + i * 125} y={760 - h * p} width={86} height={h * p} rx={16} fill={cols[i]} />;
      })}
      <Draw d="M170 640 C 280 600, 330 560, 410 520 S 560 420, 700 250 S 760 170, 800 150" at={26} len={22} w={9} stroke={BROWN} />
      <path d="M800 150 l-50 6 m50 -6 l-14 46" fill="none" stroke={BROWN} strokeWidth={9} strokeLinecap="round" opacity={interpolate(f, [46, 50], [0, 1], clamp)} />
      {[0, 1, 2].map((i) => {
        const p = interpolate((f + i * 9) % 30, [0, 30], [0, 1]);
        return <circle key={i} cx={300 + i * 140} cy={300 - p * 160} r={22} fill={YEL} opacity={(1 - p) * 0.9 * (f > 40 ? 1 : 0)} />;
      })}
      <circle cx={800} cy={150} r={26 * pop(f, 46)} fill={RED} />
      <circle cx={800} cy={150} r={26 + ((f - 46) % 24)} fill="none" stroke={RED} strokeWidth={4} opacity={f > 46 ? 1 - ((f - 46) % 24) / 24 : 0} />
    </svg>
  );
};

/* ───────── art 03: social ───────── */
const Heart: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0 18 C -40 -8, -26 -44, 0 -24 C 26 -44, 40 -8, 0 18 Z" fill={RED} />
  </g>
);
const ArtSocial: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [BLUE, YEL, GRN, RED, GRN, BLUE];
  return (
    <svg width={900} height={900} viewBox="0 0 900 900">
      <Draw d="M330 70 H570 A56 56 0 0 1 626 126 V774 A56 56 0 0 1 570 830 H330 A56 56 0 0 1 274 774 V126 A56 56 0 0 1 330 70 Z" at={0} len={16} />
      <rect x={410} y={92} width={80} height={20} rx={10} fill={BROWN} opacity={pop(f, 10)} />
      {tiles.map((c, i) => {
        const p = pop(f, 12 + i * 3);
        const cx = 330 + (i % 2) * 120 + 55, cy = 190 + Math.floor(i / 2) * 150 + 65;
        return <rect key={i} x={cx - 55 * p} y={cy - 65 * p} width={110 * p} height={130 * p} rx={18} fill={c} />;
      })}
      {[0, 1, 2].map((i) => {
        const t = ((f - 30 - i * 10) % 50) / 50;
        const on = f > 30 + i * 10;
        return <Heart key={i} x={170 + i * 22} y={620 - t * 360} s={0.9 + i * 0.25} o={on ? 1 - t : 0} />;
      })}
      {(() => {
        const p = pop(f, 34);
        return (
          <g transform={`translate(740,300) scale(${p})`}>
            <rect x={-80} y={-50} width={160} height={100} rx={34} fill={BLUE} />
            <path d="M-30 50 L-48 86 L8 50 Z" fill={BLUE} />
            {[-34, 0, 34].map((x, i) => <circle key={i} cx={x} cy={0} r={9} fill={CREAM} />)}
          </g>
        );
      })()}
      {(() => {
        const p = pop(f, 42);
        return (
          <g transform={`translate(740,560) scale(${p})`}>
            <circle r={62} fill={GRN} />
            <path d="M-18 -30 L34 0 L-18 30 Z" fill={CREAM} />
          </g>
        );
      })()}
      {(() => {
        const p = pop(f, 50);
        return (
          <g transform={`translate(150,380) scale(${p})`}>
            <circle r={56} fill={YEL} />
            <path d="M-22 4 L-4 22 L26 -18" fill="none" stroke={BROWN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })()}
    </svg>
  );
};

/* ───────── art 04: strategy ───────── */
const ArtStrategy: React.FC = () => {
  const f = useCurrentFrame();
  const arrow = interpolate(f, [24, 38], [0, 1], {easing: out, ...clamp});
  const ax = 450 + (1 - arrow) * 380, ay = 420 - (1 - arrow) * 380;
  const nodes = [
    {x: 130, y: 760, c: BLUE},
    {x: 330, y: 650, c: YEL},
    {x: 560, y: 760, c: GRN},
    {x: 770, y: 640, c: RED},
  ];
  return (
    <svg width={900} height={900} viewBox="0 0 900 900">
      {[300, 215, 130].map((r, i) => (
        <circle key={i} cx={450} cy={420} r={r * pop(f, i * 3)} fill={i === 1 ? CREAM : 'none'} stroke={BROWN} strokeWidth={6} />
      ))}
      <circle cx={450} cy={420} r={50 * pop(f, 12)} fill={RED} />
      <g transform={`translate(${ax - 450},${ay - 420})`} opacity={interpolate(f, [24, 28], [0, 1], clamp)}>
        <path d="M450 420 L690 180" stroke={BROWN} strokeWidth={9} strokeLinecap="round" />
        <path d="M690 180 l-26 -4 m26 4 l-4 -26 m4 26 l-26 -4 M690 180 l8 -34 m-8 34 l34 -8" stroke={BROWN} strokeWidth={9} strokeLinecap="round" fill="none" />
      </g>
      <Draw d="M130 760 C 220 700, 260 700, 330 650 S 470 800, 560 760 S 720 700, 770 640" at={32} len={22} w={5} stroke={BROWN} />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={26 * pop(f, 36 + i * 4)} fill={n.c} stroke={CREAM} strokeWidth={6} />
      ))}
    </svg>
  );
};

/* ───────── quick-fire colour words ───────── */
const Word: React.FC<{t: string; color: string; ink?: string}> = ({t, color, ink = '#fff'}) => {
  const f = useCurrentFrame();
  const p = slam(f, 0, 8);
  return (
    <AbsoluteFill style={{background: color, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: F, fontWeight: 500, fontSize: 250, letterSpacing: -12, color: ink, transform: `scale(${1.25 - 0.25 * p})`, opacity: p}}>{t}</div>
      <Grain o={0.1} />
    </AbsoluteFill>
  );
};

/* ───────── hook ───────── */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pulses = [0, 1, 2].map((i) => {
    const t = (f - bf(i) * 1) / 14;
    return t >= 0 && t < 1 ? t : -1;
  });
  const big = interpolate(f, [bf(1) + 4, bf(2)], [0, 1], {easing: Easing.bezier(0.5, 0, 0.1, 1), ...clamp});
  return (
    <AbsoluteFill style={{background: INK, alignItems: 'center', justifyContent: 'center'}}>
      {pulses.map((t, i) => t >= 0 && <div key={i} style={{position: 'absolute', width: 120 + t * 320, height: 120 + t * 320, borderRadius: '50%', border: `${6 - t * 4}px solid ${CREAM}`, opacity: 1 - t}} />)}
      <div style={{width: 120 + Math.min(f / 6, 1) * 0, height: 120, borderRadius: '50%', background: CREAM, transform: `scale(${1 + big * 40})`}} />
    </AbsoluteFill>
  );
};

const HookLockup: React.FC = () => (
  <AbsoluteFill style={{background: CREAM, alignItems: 'center', justifyContent: 'center'}}>
    <Lockup at={2} tag="Websites · Ads · Social · Strategy" />
    <Grain o={0.07} />
  </AbsoluteFill>
);

/* ───────── case-study card ───────── */
const Case: React.FC = () => {
  const f = useCurrentFrame();
  const a = slam(f, 4, 10);
  const b = slam(f, 9, 10);
  return (
    <CircleIn accent={OR} cx={540} cy={960}>
      <AbsoluteFill style={{background: INK, justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontFamily: F, fontWeight: 500, fontSize: 34, letterSpacing: 10, color: CREAM, opacity: 0.6 * a}}>CASE STUDY · BARBERSHOP</div>
        <div style={{fontFamily: F, fontWeight: 500, fontSize: 300, letterSpacing: -14, color: OR, opacity: b, transform: `translateY(${(1 - b) * 60}px)`, marginTop: 10}}>Barbor.</div>
        <div style={{fontFamily: F, fontWeight: 500, fontSize: 44, color: CREAM, opacity: 0.8 * slam(f, 16, 10), marginTop: 6}}>Casablanca</div>
        <Grain o={0.12} />
      </AbsoluteFill>
    </CircleIn>
  );
};

const Together: React.FC = () => {
  const f = useCurrentFrame();
  const R = (t: string, at: number, c: string) => {
    const p = interpolate(f, [at, at + 12], [0, 1], {easing: out, ...clamp});
    return <div style={{overflow: 'hidden', paddingBottom: 16}}><div style={{transform: `translateY(${(1 - p) * 110}%)`, color: c}}>{t}</div></div>;
  };
  return (
    <CircleIn accent={BLUE}>
      <AbsoluteFill style={{background: CREAM, justifyContent: 'center', padding: '0 80px'}}>
        <div style={{fontFamily: F, fontWeight: 500, fontSize: 214, letterSpacing: -10, lineHeight: 1}}>
          {R('Let’s work', 3, BROWN)}
          {R('together.', 6, BLUE)}
        </div>
        <div style={{display: 'flex', gap: 22, marginTop: 70}}>
          {[BLUE, YEL, GRN, RED].map((c, i) => <div key={i} style={{width: 46, height: 46, borderRadius: '50%', background: c, transform: `scale(${pop(f, 14 + i * 3)})`}} />)}
        </div>
        <Grain o={0.06} />
      </AbsoluteFill>
    </CircleIn>
  );
};

/* ───────── Barbor real-footage shots (beat-locked, b28–b60) ───────── */
const SHOTS: {b0: number; b1: number; p: ShotP}[] = [
  {b0: 28, b1: 31, p: {file: 'L1', from: 0.3, dur: 0, kind: 'lap', label: 'First impression', idx: 1}},
  {b0: 31, b1: 35, p: {file: 'L2', from: 0.6, dur: 0, kind: 'lap', label: 'Services, clear', idx: 2, evs: L2.ev as Ev[], push: 0.09}},
  {b0: 35, b1: 38, p: {file: 'L3', from: 0.5, dur: 0, kind: 'lap', label: 'Prices, upfront', idx: 3, evs: L3.ev as Ev[]}},
  {b0: 38, b1: 41, p: {file: 'P2', from: 0.5, dur: 0, kind: 'ph', label: 'Meet your barber', idx: 4}},
  {b0: 41, b1: 44, p: {file: 'L4', from: 0.5, dur: 0, kind: 'lap', label: 'The work speaks', idx: 5}},
  {b0: 44, b1: 56, p: {file: 'P3', from: 1.3, dur: 0, kind: 'ph', label: 'Book in seconds', idx: 6, evs: P3.ev as Ev[], push: 0.04}},
];

export const Promo3: React.FC<{bgm: boolean}> = ({bgm}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const vol = interpolate(f, [0, 8, bf(68), bf(69), durationInFrames - 2], [0, 0.85, 0.85, 0.55, 0], clamp);
  const taps = (P3.ev as Ev[]).filter((e) => e.type === 'tap');
  const pillars: {b: number; el: React.ReactNode}[] = [
    {b: 4, el: <Scene accent={BLUE} n={1} a="We build" b="websites."><ArtWeb /></Scene>},
    {b: 8, el: <Scene accent={YEL} n={2} a="We run" b="your ads."><ArtAds /></Scene>},
    {b: 12, el: <Scene accent={GRN} n={3} a="We grow" b="your social."><ArtSocial /></Scene>},
    {b: 16, el: <Scene accent={RED} n={4} a="We plan" b="strategy."><ArtStrategy /></Scene>},
  ];
  return (
    <AbsoluteFill style={{background: INK}}>
      <FontCss />
      {/* A. agency motion presentation */}
      <Sequence from={0} durationInFrames={bf(2)}><Hook /></Sequence>
      <Sequence from={bf(2) - 2} durationInFrames={bf(2) + 2}><HookLockup /></Sequence>
      {pillars.map((p) => (
        <Sequence key={p.b} from={bf(p.b)} durationInFrames={bf(4) + 2}>{p.el}</Sequence>
      ))}
      <Sequence from={bf(20)} durationInFrames={bf(1)}><Word t="Websites." color={BLUE} /></Sequence>
      <Sequence from={bf(21)} durationInFrames={bf(1)}><Word t="Ads." color={YEL} ink={BROWN} /></Sequence>
      <Sequence from={bf(22)} durationInFrames={bf(1)}><Word t="Social." color={GRN} /></Sequence>
      <Sequence from={bf(23)} durationInFrames={bf(1)}><Word t="Strategy." color={RED} /></Sequence>
      <Sequence from={bf(24)} durationInFrames={bf(4)}><Case /></Sequence>

      {/* B. Barbor showcase – real recordings */}
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={bf(s.b0) - 3} durationInFrames={bf(s.b1) - bf(s.b0) + 6}>
          <Shot {...s.p} dur={bf(s.b1) - bf(s.b0) + 6} />
        </Sequence>
      ))}
      <Sequence from={bf(56) - 3} durationInFrames={bf(4) + 6}><Duo dur={bf(4) + 6} /></Sequence>

      {/* C. agency close */}
      <Sequence from={bf(60)} durationInFrames={bf(1)}><Word t="Websites." color={BLUE} /></Sequence>
      <Sequence from={bf(61)} durationInFrames={bf(1)}><Word t="Ads." color={YEL} ink={BROWN} /></Sequence>
      <Sequence from={bf(62)} durationInFrames={bf(1)}><Word t="Social." color={GRN} /></Sequence>
      <Sequence from={bf(63)} durationInFrames={bf(1)}><Word t="Strategy." color={RED} /></Sequence>
      <Sequence from={bf(64)} durationInFrames={bf(4)}><Together /></Sequence>
      <Sequence from={bf(68)} durationInFrames={bf(8)}>
        <AbsoluteFill style={{background: CREAM, alignItems: 'center', justifyContent: 'center'}}>
          <Lockup at={2} sub="DESIGN & ENGINEERING STUDIO · CASABLANCA" />
          <Grain o={0.07} />
        </AbsoluteFill>
      </Sequence>

      <Flash at={bf(2)} color={CREAM} d={6} />
      <Flash at={bf(68)} color={CREAM} d={8} />

      {bgm && <Audio src={staticFile('audio/bgm.mp3')} volume={vol} />}

      {/* sound design */}
      <Sfx at={0} file="hit" vol={0.9} />
      <Sfx at={bf(1)} file="hit" vol={0.7} />
      <Sfx at={bf(2)} file="impact" vol={0.8} />
      {[4, 8, 12, 16].map((b) => (
        <React.Fragment key={b}>
          <Sfx at={bf(b) - 2} file="whoosh" vol={0.7} />
          <Sfx at={bf(b) + 6} file="snap" vol={0.5} />
        </React.Fragment>
      ))}
      {[20, 21, 22, 23, 60, 61, 62, 63].map((b) => <Sfx key={b} at={bf(b)} file="hit" vol={0.75} />)}
      <Sfx at={bf(28) - 146} file="riser" vol={0.55} />
      <Sfx at={bf(24)} file="impact" vol={0.8} />
      {[28, 31, 35, 38, 41, 44, 56].map((b) => <Sfx key={b} at={bf(b) - 5} file={b % 2 ? 'whoosh2' : 'whoosh'} vol={0.7} />)}
      {taps.map((e, i) => <Sfx key={i} at={bf(44) - 3 + Math.round((e.t - 1.3) * 30)} file="uiclick" vol={0.9} />)}
      <Sfx at={bf(64) - 2} file="whoosh2" vol={0.7} />
      <Sfx at={bf(68)} file="impact" vol={0.9} />
    </AbsoluteFill>
  );
};
