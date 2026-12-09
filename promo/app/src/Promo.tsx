import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/* ───────── timing: 124 BPM @30fps, 64 beats = 16 bars ───────── */
const BEAT = (60 / 124) * 30; // 14.516 frames
export const bf = (n: number) => Math.round(n * BEAT);
export const TOTAL = bf(64);

/* ───────── tokens (pulled from the two live sites) ───────── */
const OR = '#F0AD73'; // Barbor accent
const INK = '#111111'; // Barbor bg
const CREAM = '#F6F4F1'; // Kreavik bg
const BROWN = '#2B2724'; // Kreavik text
const F_DISPLAY = 'Boldonse, sans-serif';
const F_BODY = 'DM Sans, sans-serif';
const F_KREAVIK = 'Instrument Sans, sans-serif';

const FontCss = () => (
  <style>{`
@font-face{font-family:Boldonse;src:url(${staticFile('fonts/boldonse.woff2')}) format('woff2')}
@font-face{font-family:'DM Sans';src:url(${staticFile('fonts/dmsans.woff2')}) format('woff2');font-weight:100 1000}
@font-face{font-family:'Instrument Sans';src:url(${staticFile('fonts/instrument.woff2')}) format('woff2');font-weight:400 700}
`}</style>
);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const glide = Easing.bezier(0.65, 0, 0.2, 1);
const out = Easing.bezier(0.16, 1, 0.3, 1);

/* piecewise scroll: stops = [[frame, y], ...] smooth glide between, holds between pairs */
const scrollAt = (f: number, stops: [number, number][]) => {
  if (f <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [f0, y0] = stops[i];
    const [f1, y1] = stops[i + 1];
    if (f >= f0 && f <= f1) return interpolate(f, [f0, f1], [y0, y1], {easing: glide, ...clamp});
  }
  return stops[stops.length - 1][1];
};

/* slam-in: 0→1 quick, overshoot-free, deterministic */
const slam = (f: number, at = 0, d = 8) => interpolate(f, [at, at + d], [0, 1], {easing: out, ...clamp});

/* ───────── devices ───────── */
const Laptop: React.FC<{src: string; scroll: number; pageW?: number}> = ({src, scroll}) => (
  <div style={{width: 1440 + 44, position: 'relative'}}>
    <div style={{background: '#050505', borderRadius: 34, padding: 22, boxShadow: '0 0 0 3px #2a2a2a, 0 60px 140px rgba(0,0,0,.75)'}}>
      <div style={{width: 1440, height: 900, overflow: 'hidden', borderRadius: 14, position: 'relative', background: '#000'}}>
        <Img src={staticFile(src)} style={{width: 1440, position: 'absolute', top: 0, left: 0, transform: `translate3d(0,${-scroll}px,0)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 32%)'}} />
      </div>
    </div>
    <div style={{height: 34, margin: '0 -70px', background: 'linear-gradient(#cfcfcf,#7d7d7d)', borderRadius: '0 0 60px 60px', boxShadow: '0 40px 80px rgba(0,0,0,.6)'}} />
  </div>
);

const Phone: React.FC<{src: string; scroll: number}> = ({src, scroll}) => (
  <div style={{width: 390 + 28, background: '#050505', borderRadius: 66, padding: 14, boxShadow: '0 0 0 3px #3a3a3a, 0 70px 140px rgba(0,0,0,.7)', position: 'relative'}}>
    <div style={{width: 390, height: 844, borderRadius: 52, overflow: 'hidden', position: 'relative', background: '#000'}}>
      {Array.from({length: 9}).map((_, i) => {
        const top = i * 2000 - scroll;
        if (top > 900 || top < -2100) return null;
        return <Img key={i} src={staticFile(src.replace('.jpg', `-${i}.jpg`))} style={{position: 'absolute', left: 0, top: 0, width: 390, height: 2000, transform: `translate3d(0,${top}px,0)`}} />;
      })}
      <div style={{position: 'absolute', top: 12, left: '50%', width: 118, height: 34, marginLeft: -59, borderRadius: 20, background: '#000'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 30%)'}} />
    </div>
  </div>
);

/* ───────── fx ───────── */
const Grain: React.FC<{o?: number}> = ({o = 0.1}) => {
  const f = useCurrentFrame();
  const j = (f * 37) % 211;
  return <AbsoluteFill style={{backgroundImage: `url(${staticFile('img/noise.png')})`, backgroundPosition: `${j}px ${(j * 3) % 199}px`, opacity: o, mixBlendMode: 'overlay', pointerEvents: 'none'}} />;
};
const Vignette: React.FC<{o?: number}> = ({o = 0.55}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,${o}) 100%)`, pointerEvents: 'none'}} />;

const Flash: React.FC<{at: number; d?: number; color?: string}> = ({at, d = 7, color = '#fff'}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - 1, at, at + d], [0, 1, 0], clamp);
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

const BigGhost: React.FC<{text: string; color: string; speed?: number; y?: number; font?: string; size?: number}> = ({text, color, speed = 1.2, y = 0, font = F_DISPLAY, size = 300}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, top: y, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color: 'transparent', WebkitTextStroke: `2px ${color}`, transform: `translateX(${-f * speed * 4}px)`, opacity: 0.5, letterSpacing: -4}}>
      {text} {text} {text}
    </div>
  );
};

const Chip: React.FC<{at: number; x: number; y: number; label: string; sub?: string; dark?: boolean; rot?: number}> = ({at, x, y, label, sub, dark, rot = 0}) => {
  const f = useCurrentFrame();
  const p = slam(f, at, 10);
  const fade = interpolate(f, [at + bf(4) - 8, at + bf(4)], [1, 0], {...clamp});
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + 0.2 * p}) rotate(${rot}deg)`, opacity: p * (at + bf(4) > 0 ? fade : 1), padding: '22px 34px', borderRadius: 26, background: dark ? INK : OR, color: dark ? '#fff' : INK, fontFamily: F_BODY, fontWeight: 800, fontSize: 40, boxShadow: '0 24px 60px rgba(0,0,0,.45)', border: dark ? `2px solid ${OR}` : 'none'}}>
      <div style={{letterSpacing: 1}}>{label}</div>
      {sub && <div style={{fontWeight: 500, fontSize: 28, opacity: 0.75, marginTop: 4}}>{sub}</div>}
    </div>
  );
};

/* kinetic headline lines (Boldonse) */
const Line: React.FC<{t: string; at: number; size: number; color?: string; y: number; stroke?: boolean; hold?: number; align?: 'center' | 'left'; font?: string; weight?: number}> = ({t, at, size, color = '#fff', y, stroke, hold = 999, align = 'center', font = F_DISPLAY, weight}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + hold) return null;
  const p = slam(f, at, 7);
  const leave = interpolate(f, [at + hold - 5, at + hold], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: align, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.05, color: stroke ? 'transparent' : color, WebkitTextStroke: stroke ? `3px ${color}` : undefined, transform: `scale(${1.5 - 0.5 * p}) translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 18}px)`, opacity: p * leave, letterSpacing: -2, padding: '0 40px'}}>
      {t}
    </div>
  );
};

const Tag: React.FC<{light?: boolean}> = ({light}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 14], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 70, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: o, fontFamily: F_KREAVIK, fontWeight: 500, fontSize: 34, color: light ? BROWN : '#fff'}}>
      <span style={{letterSpacing: 1}}>Barbor <span style={{opacity: 0.5}}>×</span> Kreavik</span>
      <span style={{fontSize: 26, opacity: 0.6, letterSpacing: 3}}>WEBSITE PROMO</span>
    </div>
  );
};

/* ───────── scene A — hook (beats 0–8) ───────── */
const SceneA: React.FC = () => {
  const f = useCurrentFrame();
  const shake = (f >= bf(4) && f < bf(4) + 6) ? ((f * 7) % 5) - 2 : 0;
  const split = f >= bf(4) && f < bf(4) + 8 ? 12 : f >= bf(6) && f < bf(6) + 8 ? 8 : 0;
  const zoom = interpolate(f, [0, bf(8)], [1, 1.08]);
  return (
    <AbsoluteFill style={{background: '#0a0a0a', transform: `translate(${shake}px,${-shake}px) scale(${zoom})`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, rgba(240,173,115,.22), rgba(0,0,0,0) 60%)`}} />
      <BigGhost text="BARBER" color="#ffffff22" y={1250} size={420} speed={0.8} />
      <div style={{position: 'absolute', inset: 0, filter: split ? `drop-shadow(${split}px 0 0 rgba(255,60,60,.8)) drop-shadow(${-split}px 0 0 rgba(60,220,255,.8))` : undefined}}>
        <Line t="THEY" at={0} hold={bf(2)} size={150} y={620} color="#fff" />
        <Line t="GOOGLED" at={0} hold={bf(2)} size={150} y={780} color="#fff" />
        <Line t="YOU." at={3} hold={bf(2)} size={260} y={980} color={OR} />

        <Line t="ONE" at={bf(2)} hold={bf(2)} size={200} y={700} color="#fff" />
        <Line t="LOOK." at={bf(2)} hold={bf(2)} size={260} y={900} color={OR} />

        <Line t="BAD SITE" at={bf(4)} hold={bf(2)} size={170} y={760} color="#fff" />
        <Line t="= GONE." at={bf(4) + 3} hold={bf(2)} size={230} y={940} color="#ff4d3d" />

        <Line t="EMPTY" at={bf(6)} hold={bf(2)} size={190} y={700} color="#fff" />
        <Line t="CHAIRS." at={bf(6)} hold={bf(2)} size={230} y={900} color={OR} stroke />
      </div>
      <Sequence from={0}>
        <div style={{position: 'absolute', bottom: 120, width: '100%', textAlign: 'center', fontFamily: F_BODY, fontWeight: 600, letterSpacing: 8, color: '#ffffff88', fontSize: 28}}>
          {f < bf(2) ? 'EVERY NEW CLIENT STARTS HERE' : f < bf(4) ? '10 SECONDS TO CONVINCE' : f < bf(6) ? 'THEY NEVER BOOK' : 'FIX IT'}
        </div>
      </Sequence>
      <Vignette />
    </AbsoluteFill>
  );
};

/* ───────── scene B — brand slam (beats 8–12) ───────── */
const SceneB: React.FC = () => {
  const f = useCurrentFrame();
  const letters = 'BARBOR'.split('');
  const sub = slam(f, bf(2), 10);
  return (
    <AbsoluteFill style={{background: OR}}>
      <BigGhost text="BARBOR" color="#11111122" y={80} size={500} speed={1.5} />
      <BigGhost text="BARBOR" color="#11111122" y={1250} size={500} speed={-1.5} />
      <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', fontFamily: F_DISPLAY, fontSize: 190, color: INK, letterSpacing: -4}}>
        {letters.map((c, i) => {
          const p = slam(f, 2 + i * 2, 9);
          return <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - p) * 220}px) rotate(${(1 - p) * 12}deg)`, opacity: p}}>{c}</span>;
        })}
      </div>
      <div style={{position: 'absolute', top: 960, left: 0, right: 0, textAlign: 'center', fontFamily: F_BODY, fontWeight: 800, fontSize: 50, color: INK, opacity: sub, transform: `translateY(${(1 - sub) * 30}px)`, letterSpacing: 2}}>
        A WEBSITE THAT FILLS CHAIRS.
      </div>
      <div style={{position: 'absolute', top: 1060, left: 140, height: 10, width: interpolate(f, [bf(2) + 4, bf(3)], [0, 800], {easing: out, ...clamp}), background: INK, borderRadius: 5}} />
      <div style={{position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', fontFamily: F_KREAVIK, fontWeight: 500, fontSize: 40, color: INK, opacity: slam(f, bf(3), 8)}}>
        Barbershop · Maârif, Casablanca
      </div>
      <Grain o={0.18} />
    </AbsoluteFill>
  );
};

/* ───────── scene C — laptop pro scroll (beats 12–28) ───────── */
const LAP_STOPS: [number, number][] = [
  [0, 0],
  [bf(3), 0],
  [bf(5), 3300],
  [bf(7), 3300],
  [bf(9), 5600],
  [bf(11), 5600],
  [bf(13), 8350],
  [bf(15), 8350],
  [bf(16), 9650],
];
const SceneC: React.FC = () => {
  const f = useCurrentFrame();
  const y = scrollAt(f, LAP_STOPS);
  const rotY = interpolate(f, [0, bf(16)], [-16, 10]);
  const rotX = 10 + Math.sin(f / 40) * 2;
  const scale = interpolate(f, [0, bf(16)], [1.02, 1.28]);
  const camX = interpolate(f, [0, bf(16)], [140, -160]);
  return (
    <AbsoluteFill style={{background: INK}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 70% 40%, rgba(240,173,115,.28), rgba(0,0,0,0) 55%)`}} />
      <BigGhost text="REAL SITE" color="#ffffff1c" y={100} size={380} speed={1} />
      <BigGhost text="REAL SCROLL" color="#ffffff1c" y={1380} size={380} speed={-0.8} />
      <AbsoluteFill style={{perspective: 2200, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `translateX(${camX}px) translateY(40px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale * 0.74})`, transformStyle: 'preserve-3d'}}>
          <Laptop src="img/b-lap.jpg" scroll={y} />
        </div>
      </AbsoluteFill>
      <Line t="HERO THAT" at={2} hold={bf(4) - 4} size={84} y={230} />
      <Line t="HITS." at={5} hold={bf(4) - 7} size={150} y={340} color={OR} />
      <Line t="SERVICES," at={bf(4)} hold={bf(4) - 4} size={84} y={230} />
      <Line t="CLEAR." at={bf(4) + 3} hold={bf(4) - 7} size={150} y={340} color={OR} />
      <Line t="PRICES," at={bf(8)} hold={bf(4) - 4} size={84} y={230} />
      <Line t="UPFRONT." at={bf(8) + 3} hold={bf(4) - 7} size={150} y={340} color={OR} />
      <Line t="BOOKING" at={bf(12)} hold={bf(4)} size={84} y={230} />
      <Line t="IN SECONDS." at={bf(12) + 3} hold={bf(4)} size={112} y={340} color={OR} />
      <Chip at={bf(5)} x={60} y={1470} label="SERVICES" sub="cuts · beard · hot towel" />
      <Chip at={bf(9)} x={560} y={1500} label="FROM 80 DH" sub="haircut" dark rot={-3} />
      <Chip at={bf(13)} x={90} y={1520} label="BOOK NOW" sub="pick barber · date · time" />
      <Tag />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};

/* ───────── scene D — phone pro scroll (beats 28–44) ───────── */
const PH_STOPS: [number, number][] = [
  [0, 0],
  [bf(2), 0],
  [bf(4), 1500],
  [bf(6), 1500],
  [bf(8), 6500],
  [bf(10), 6500],
  [bf(12), 9600],
  [bf(14), 9600],
  [bf(16), 13400],
];
const SceneD: React.FC = () => {
  const f = useCurrentFrame();
  const y = scrollAt(f, PH_STOPS);
  const rotY = interpolate(f, [0, bf(8), bf(16)], [-20, 6, -12]);
  const rotX = 8 + Math.sin(f / 33) * 2;
  const scale = interpolate(f, [0, bf(16)], [1.1, 1.42]);
  const phoneAlt: [number, number][] = [[0, 0]];
  void phoneAlt;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #151515, #0a0a0a)`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 30% 60%, rgba(240,173,115,.3), rgba(0,0,0,0) 55%)`}} />
      <BigGhost text="PHONE FIRST" color="#ffffff1c" y={60} size={380} speed={-1} />
      <BigGhost text="THUMB FIRST" color="#ffffff1c" y={1450} size={380} speed={1.2} />
      <AbsoluteFill style={{perspective: 2000, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `translateY(60px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`}}>
          <Phone src="img/b-ph.jpg" scroll={y} />
        </div>
      </AbsoluteFill>
      <Line t="THUMB-FIRST." at={2} hold={bf(4) - 4} size={96} y={190} />
      <Line t="SMOOTH." at={bf(4)} hold={bf(4) - 4} size={150} y={200} color={OR} />
      <Line t="FAST." at={bf(8)} hold={bf(4) - 4} size={170} y={200} color="#fff" />
      <Line t="BOOK ON THE GO." at={bf(12)} hold={bf(4)} size={86} y={210} color={OR} />
      <Chip at={bf(3)} x={40} y={1260} label="MOBILE MENU" dark rot={-4} />
      <Chip at={bf(7)} x={640} y={1380} label="TEAM" sub="meet your barber" rot={4} />
      <Chip at={bf(11)} x={40} y={1180} label="FAQ" sub="answers before they call" dark rot={-3} />
      <Chip at={bf(14)} x={560} y={1530} label="BOOK" sub="in a few taps" rot={3} />
      <Tag />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};

/* ───────── scene E — duo (beats 44–52) ───────── */
const SceneE: React.FC = () => {
  const f = useCurrentFrame();
  const lapY = scrollAt(f, [[0, 8350], [bf(8), 10650]]);
  const phY = scrollAt(f, [[0, 9600], [bf(8), 12200]]);
  const orbit = interpolate(f, [0, bf(8)], [-22, 22]);
  const sc = interpolate(f, [0, bf(8)], [0.96, 1.1]);
  const pIn = slam(f, 6, 16);
  return (
    <AbsoluteFill style={{background: OR}}>
      <BigGhost text="EVERY SCREEN" color="#11111130" y={40} size={400} speed={1.2} />
      <BigGhost text="EVERY SCREEN" color="#11111130" y={1450} size={400} speed={-1} />
      <AbsoluteFill style={{perspective: 2400, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `rotateY(${orbit}deg) rotateX(6deg) scale(${sc})`, transformStyle: 'preserve-3d', position: 'relative'}}>
          <div style={{transform: `translate3d(-80px, -60px, -120px) scale(0.62)`}}>
            <Laptop src="img/b-lap.jpg" scroll={lapY} />
          </div>
          <div style={{position: 'absolute', left: 330, top: 190, transform: `translate3d(0, ${(1 - pIn) * 500}px, 160px) scale(0.78) rotateZ(${(1 - pIn) * 6}deg)`, opacity: pIn}}>
            <Phone src="img/b-ph.jpg" scroll={phY} />
          </div>
        </div>
      </AbsoluteFill>
      <Line t="SHARP ON" at={0} hold={bf(4)} size={110} y={190} color={INK} />
      <Line t="EVERY SCREEN." at={4} hold={bf(4) - 4} size={92} y={320} color="#fff" />
      <Line t="100%" at={bf(4)} hold={bf(4)} size={150} y={1480} color={INK} />
      <Line t="RESPONSIVE." at={bf(4) + 3} hold={bf(4)} size={88} y={1690} color="#fff" />
      <Tag light />
      <Grain o={0.16} />
    </AbsoluteFill>
  );
};

/* ───────── scene F — Kreavik reveal + CTA (beats 52–64) ───────── */
const K_STOPS: [number, number][] = [[0, 0], [bf(4), 0], [bf(8), 2600], [bf(12), 7200]];
const SceneF: React.FC = () => {
  const f = useCurrentFrame();
  const y = scrollAt(f, K_STOPS);
  const nameP = slam(f, 3, 12);
  const cta = slam(f, bf(8), 10);
  const lapIn = slam(f, bf(1), 20);
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: F_KREAVIK, fontWeight: 500, color: BROWN, fontSize: 40, letterSpacing: 10, opacity: nameP}}>
        DESIGNED &amp; BUILT BY
      </div>
      <div style={{position: 'absolute', top: 320, width: '100%', textAlign: 'center', fontFamily: F_KREAVIK, fontWeight: 500, color: BROWN, fontSize: 250, letterSpacing: -10, transform: `translateY(${(1 - nameP) * 100}px) scale(${0.9 + 0.1 * nameP})`, opacity: nameP}}>
        Kreavik
      </div>
      <AbsoluteFill style={{perspective: 2200, alignItems: 'center', justifyContent: 'flex-end'}}>
        <div style={{transform: `translateY(${(1 - lapIn) * 700 - 150}px) rotateX(16deg) rotateY(${interpolate(f, [0, bf(12)], [-10, 8])}deg) scale(0.78)`, filter: 'drop-shadow(0 50px 70px rgba(43,39,36,.35))'}}>
          <Laptop src="img/k-lap.jpg" scroll={y} />
        </div>
      </AbsoluteFill>
      <Line t="Your shop deserves" at={bf(4)} hold={bf(4) - 3} size={76} y={640} color={BROWN} font={F_KREAVIK} weight={500} />
      <Line t="a site like this." at={bf(4) + 3} hold={bf(4) - 6} size={76} y={730} color={BROWN} font={F_KREAVIK} weight={500} />
      {f >= bf(8) && (
        <AbsoluteFill style={{background: BROWN, opacity: cta, alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
          <div style={{fontFamily: F_KREAVIK, fontWeight: 500, fontSize: 80, color: '#fff', letterSpacing: -2, textAlign: 'center', transform: `translateY(${(1 - cta) * 40}px)`}}>
            Let’s build<br />yours.
          </div>
          <div style={{marginTop: 70, padding: '34px 70px', borderRadius: 100, background: CREAM, color: BROWN, fontFamily: F_KREAVIK, fontWeight: 500, fontSize: 52, transform: `scale(${0.9 + 0.1 * cta})`}}>
            kreavik.vercel.app
          </div>
          <div style={{marginTop: 70, fontFamily: F_KREAVIK, fontSize: 34, color: '#ffffff99', letterSpacing: 4}}>
            DESIGN &amp; ENGINEERING STUDIO · CASABLANCA
          </div>
          <div style={{position: 'absolute', bottom: 110, fontFamily: F_KREAVIK, fontWeight: 500, fontSize: 96, color: '#fff', opacity: slam(f, bf(9), 10)}}>
            Kreavik
          </div>
        </AbsoluteFill>
      )}
      <Grain o={0.07} />
    </AbsoluteFill>
  );
};

/* ───────── sfx ───────── */
const Sfx: React.FC<{at: number; file: string; vol?: number; from?: number}> = ({at, file, vol = 0.8, from = 0}) => (
  <Sequence from={at}>
    <Audio src={staticFile(`audio/${file}.mp3`)} volume={vol} startFrom={from} />
  </Sequence>
);

export const Promo: React.FC<{bgm: boolean}> = ({bgm}) => {
  const {durationInFrames} = useVideoConfig();
  const f = useCurrentFrame();
  const bgmVol = interpolate(f, [0, 10, durationInFrames - bf(3), durationInFrames], [0, 0.9, 0.9, 0], clamp);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <FontCss />
      <Sequence from={0} durationInFrames={bf(8)}><SceneA /></Sequence>
      <Sequence from={bf(8)} durationInFrames={bf(4)}><SceneB /></Sequence>
      <Sequence from={bf(12)} durationInFrames={bf(16)}><SceneC /></Sequence>
      <Sequence from={bf(28)} durationInFrames={bf(16)}><SceneD /></Sequence>
      <Sequence from={bf(44)} durationInFrames={bf(8)}><SceneE /></Sequence>
      <Sequence from={bf(52)} durationInFrames={bf(12)}><SceneF /></Sequence>

      {/* flash cuts on the downbeat of each scene */}
      <Flash at={bf(8)} color="#fff" />
      <Flash at={bf(12)} color={OR} d={9} />
      <Flash at={bf(28)} color="#fff" d={8} />
      <Flash at={bf(44)} color="#fff" d={8} />
      <Flash at={bf(52)} color="#fff" d={10} />

      {bgm && <Audio src={staticFile('audio/bgm.mp3')} volume={bgmVol} />}
      {/* sound design */}
      <Sfx at={0} file="hit" vol={0.9} />
      <Sfx at={bf(2)} file="hit" vol={0.8} />
      <Sfx at={bf(4)} file="hit" vol={0.9} />
      <Sfx at={bf(6)} file="hit" vol={0.9} />
      <Sfx at={bf(8) - 72} file="riser" vol={0.7} />
      <Sfx at={bf(8)} file="impact" vol={0.9} />
      <Sfx at={bf(12) - 4} file="whoosh" vol={0.8} />
      <Sfx at={bf(28) - 4} file="whoosh2" vol={0.8} />
      <Sfx at={bf(28)} file="snap" vol={0.7} />
      <Sfx at={bf(44) - 4} file="whoosh" vol={0.8} />
      <Sfx at={bf(44)} file="snap" vol={0.7} />
      <Sfx at={bf(52) - 4} file="whoosh2" vol={0.8} />
      <Sfx at={bf(52)} file="impact" vol={0.8} />
      <Sfx at={bf(60)} file="hit" vol={0.8} />
      {[4, 8, 12, 16, 20, 24].map((b) => (
        <Sfx key={b} at={bf(12 + b) - 3} file="snap" vol={0.35} />
      ))}
    </AbsoluteFill>
  );
};
