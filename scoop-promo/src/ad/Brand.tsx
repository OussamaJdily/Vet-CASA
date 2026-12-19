import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F, FLAVOURS } from '../theme';
import { clamp, prog } from '../components/ui';
import { Letters, shake, Whip, Words } from './fx';
import { bf, len, SEC } from './timeline';

// THE DROP (beat 16): the wordmark slams in letter by letter, flavour extrusions kick out,
// five scoops pop, tagline. Whole-frame slam #1.
export const Brand: React.FC = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 3, 14, 16);
  const cols = [C.pistachio, C.strawberry, C.lemon, C.blueberry, C.apricot];
  return (
    <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${sh.x}px, ${sh.y}px) scale(${sh.s * (1 + 0.04 * prog(f, 0, len('brand'), EASE.out))})` }}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'translateY(-70px)' }}>
            {/* flavour extrusion copies behind each letter */}
            {[2, 1, 0].map((layer) => (
              <div key={layer} style={{ position: 'absolute', inset: 0 }}>
                <Letters
                  text="scoop"
                  f={f}
                  at={-2}
                  stagger={2}
                  dur={10}
                  dy={-140}
                  style={{ fontFamily: F.display, fontWeight: 700, fontSize: 380, letterSpacing: -12, lineHeight: 1 }}
                  letterStyle={(i) => {
                    const k = prog(f, i * 2 + 6, i * 2 + 16, EASE.land);
                    const d = (layer + 1) * 9 * k;
                    return { color: cols[(i + layer) % 5], transform: `translate(${d}px, ${d}px)` };
                  }}
                />
              </div>
            ))}
            <Letters
              text="scoop"
              f={f}
              at={-2}
              stagger={2}
              dur={10}
              dy={-140}
              style={{ position: 'relative', fontFamily: F.display, fontWeight: 700, fontSize: 380, letterSpacing: -12, lineHeight: 1, color: C.ink }}
            />
          </div>
        </AbsoluteFill>
        {/* five scoops */}
        <div style={{ position: 'absolute', top: 640, width: '100%', display: 'flex', justifyContent: 'center', gap: 26 }}>
          {FLAVOURS.map((col, i) => {
            const p = prog(f, 12 + i * 2, 22 + i * 2, EASE.land);
            return <div key={i} style={{ width: 40, height: 40, borderRadius: 99, background: col, transform: `scale(${p})`, boxShadow: 'inset 0 0 0 2px rgba(23,20,15,0.06)' }} />;
          })}
        </div>
        <div style={{ position: 'absolute', top: 730, width: '100%', textAlign: 'center', color: C.ink }}>
          <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 64, letterSpacing: -0.6 }}>
            <Words text="La mode, parfum gelato." f={f} at={18} stagger={2.5} />
          </div>
          <div style={{ fontFamily: F.arabic, fontWeight: 600, fontSize: 56, color: C.inkSoft, marginTop: 6 }}>
            <Words text="الموضة بنكهة الجيلاتو" f={f} at={24} stagger={2.5} rtl />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- LOOKS (4 x 2 beats)
const LOOKS = [
  { name: 'Blueberry', ar: 'توت أزرق', bg: C.blueberry, img: 'look-blueberry', price: '7 480 DH' },
  { name: 'Strawberry', ar: 'فراولة', bg: C.strawberry, img: 'look-strawberry', price: '8 140 DH' },
  { name: 'Pistachio', ar: 'فستق', bg: C.pistachio, img: 'look-pistachio', price: '7 150 DH' },
  { name: 'Lemon', ar: 'ليمون', bg: C.lemon, img: 'look-lemon', price: '6 380 DH' },
];
// wipe direction per card: up, from right, down, from left
const WIPES = [
  (w: number) => `inset(${(1 - w) * 100}% 0 0 0)`,
  (w: number) => `inset(0 0 0 ${(1 - w) * 100}%)`,
  (w: number) => `inset(0 0 ${(1 - w) * 100}% 0)`,
  (w: number) => `inset(0 ${(1 - w) * 100}% 0 0)`,
];

const Card: React.FC<{ i: number; t: number; dur: number }> = ({ i, t, dur }) => {
  const L = LOOKS[i];
  const wipe = prog(t, 0, 7, EASE.inOut);
  const ph = prog(t, 2, 15, EASE.land);
  const phv = Math.abs(prog(t + 0.5, 2, 15, EASE.land) - prog(t - 0.5, 2, 15, EASE.land)) * 300;
  const pr = prog(t, 9, 19, EASE.land);
  const drift = interpolate(t, [0, dur + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ clipPath: WIPES[i](wipe), background: L.bg }}>
      {/* giant outline index behind */}
      <div
        style={{
          position: 'absolute',
          right: 610,
          top: -60,
          fontFamily: F.display,
          fontWeight: 700,
          fontSize: 520,
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '3px rgba(23,20,15,0.12)',
          transform: `translateY(${(1 - prog(t, 0, 16, EASE.out)) * 80 - drift * 30}px)`,
        }}
      >
        0{i + 1}
      </div>
      <div style={{ position: 'absolute', left: 128, top: 300, color: C.ink }}>
        <div style={{ overflow: 'hidden', padding: '6px 20px 16px 6px', margin: '-6px 0 -16px' }}>
          <Letters
            text={L.name}
            f={t}
            at={2}
            stagger={1}
            rot={8}
            style={{ fontFamily: F.display, fontWeight: 700, fontSize: 176, letterSpacing: -6, lineHeight: 1, transform: `translateX(${-drift * 16}px)` }}
          />
        </div>
        <div style={{ fontFamily: F.arabic, fontWeight: 700, fontSize: 92, marginTop: 10 }}>
          <Words text={L.ar} f={t} at={6} rtl />
        </div>
        <div
          style={{
            marginTop: 36,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '16px 30px',
            borderRadius: 99,
            background: C.ink,
            color: C.cream,
            opacity: Math.min(1, pr * 2),
            transform: `scale(${0.6 + 0.4 * pr})`,
            transformOrigin: 'left center',
          }}
        >
          <span style={{ fontFamily: F.body, fontWeight: 500, fontSize: 34, opacity: 0.75 }}>Le look</span>
          <span style={{ fontFamily: F.body, fontWeight: 700, fontSize: 40 }}>{L.price}</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1196,
          top: 170,
          width: 592,
          height: 740,
          borderRadius: 40,
          overflow: 'hidden',
          boxShadow: '0 40px 80px rgba(23,20,15,0.22)',
          transform: `translateY(${(1 - ph) * 300}px) rotate(${(1 - ph) * 6 - 1.5}deg)`,
          filter: phv > 1 ? `blur(${Math.min(10, phv * 0.12).toFixed(1)}px)` : undefined,
        }}
      >
        <Img src={staticFile(`img/${L.img}.png`)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 - 0.08 * drift})` }} />
      </div>
    </AbsoluteFill>
  );
};

export const LOOK_STARTS = [0, 1, 2, 3].map((i) => bf(20 + i * 2) - SEC.looks.from);

export const Looks: React.FC = () => {
  const f = useCurrentFrame();
  const out = len('looks') - 12;
  const ends = [...LOOK_STARTS.slice(1), len('looks')];
  return (
    <Whip f={f} axis="x" outAt={out}>
      <AbsoluteFill style={{ background: C.cream }}>
        {LOOK_STARTS.map((s, i) => {
          if (f < s || f >= ends[i] + 8) return null;
          return <Card key={i} i={i} t={f - s} dur={ends[i] - s} />;
        })}
      </AbsoluteFill>
    </Whip>
  );
};
