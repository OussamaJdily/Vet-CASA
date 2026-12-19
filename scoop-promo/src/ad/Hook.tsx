import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { clamp, Cursor, prog } from '../components/ui';
import { pathAt, pressAt } from '../components/footage';
import { Blur, Letters, Whip, Words } from './fx';
import { bf, lb } from './timeline';

// HOOK (0–3.7 s): the site's own "Shuffle" idea turned into a motion-graphics slot machine.
// Frame 0 is already in motion. Three outfits land on the beat, each flooding a flavour.
const TOPS = ['corduroy-jacket', 'velvet-blazer', 'silk-bow-blouse', 'suede-bomber', 'cashmere-cardigan', 'knit-polo', 'double-breasted-jacket', 'suede-overshirt'];
const BOTTOMS = ['fluid-wide-trousers', 'pleated-maxi-skirt', 'silk-wide-trousers', 'tweed-mini-skirt', 'ecru-wide-trousers'];
const SHOES = ['burgundy-loafer', 'kitten-slingback', 'satin-mule', 'nude-pump', 'satin-slingback', 'patent-loafer', 'bow-ballet-flat'];

const SLOTS = [
  { list: TOPS, cy: 262, h: 380, bw: 330, bh: 340 },
  { list: BOTTOMS, cy: 640, h: 360, bw: 300, bh: 330 },
  { list: SHOES, cy: 928, h: 170, bw: 300, bh: 130 },
];
const RX = 1350; // reel column centre

const SETS = [
  { items: ['boucle-jacket', 'tweed-mini-skirt', 'bow-ballet-flat'], bg: C.strawberry, click: -16, land: [bf(1), bf(1.5), bf(2)] },
  { items: ['cable-crewneck', 'ecru-wide-trousers', 'patent-loafer'], bg: C.lemon, click: bf(3.5), land: [bf(4), bf(4.5), bf(5)] },
  { items: ['tailored-blazer', 'silk-wide-trousers', 'polished-derby'], bg: C.blueberry, click: bf(5.75), land: [bf(6.25), bf(6.5), bf(6.75)] },
];
const STEP = 9; // items passed per spin
const SPIN = Easing.bezier(0.42, 0, 0.22, 1);

const reelPos = (s: number, f: number) => {
  let p = 0;
  for (let k = 0; k < SETS.length; k++) {
    const a = SETS[k].click + 1 + s * 0.5;
    const l = SETS[k].land[s];
    const from = k * STEP;
    const to = (k + 1) * STEP;
    if (f < a) break;
    if (f < l) {
      p = from + (to - from) * SPIN((f - a) / (l - a));
      break;
    }
    // landing clunk: damped overshoot past the stop, then settle
    const u = f - l;
    p = to + 0.09 * Math.exp(-u / 3.2) * Math.sin(u * 0.95);
  }
  return p;
};
const itemAt = (s: number, i: number) => {
  if (i > 0 && i % STEP === 0 && i / STEP <= SETS.length) return SETS[i / STEP - 1].items[s];
  const L = SLOTS[s].list;
  return L[(((i * 3 + s * 5) % L.length) + L.length) % L.length];
};

const Reel: React.FC<{ s: number; f: number }> = ({ s, f }) => {
  const S = SLOTS[s];
  const p = reelPos(s, f);
  const v = Math.abs(reelPos(s, f + 0.5) - reelPos(s, f - 0.5)) * S.h;
  const base = Math.floor(p);
  return (
    <div
      style={{
        position: 'absolute',
        left: RX - 260,
        top: S.cy - S.h / 2,
        width: 520,
        height: S.h,
        overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(transparent, #000 14%, #000 86%, transparent)',
      }}
    >
      <Blur y={Math.min(30, v * 0.22)} style={{ position: 'absolute', inset: 0 }}>
        {[base - 1, base, base + 1, base + 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              top: (i - p) * S.h,
              width: 520,
              height: S.h,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Img
              src={staticFile(`img/${itemAt(s, i)}.png`)}
              style={{ maxWidth: S.bw, maxHeight: S.bh, objectFit: 'contain', filter: 'drop-shadow(0 18px 22px rgba(23,20,15,0.18))' }}
            />
          </div>
        ))}
      </Blur>
    </div>
  );
};

const COPY = [
  { fr: ['Un clic.'], ar: 'نقرة واحدة.', at: -5 },
  { fr: ['Un look', 'complet.'], ar: 'إطلالة كاملة.', at: SETS[0].land[2] + 1 },
  { fr: ['À votre', 'parfum.'], ar: 'على ذوقكم.', at: SETS[1].land[2] + 1 },
];

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const exit = lb('hook', 8) - 10; // whip up into the site

  const press = pressAt([SETS[1].click, SETS[2].click], f, 14);
  const cur = pathAt(
    [
      [0, 760, 1120],
      [SETS[1].click - 8, 300, 818],
      [SETS[1].click + 6, 300, 818],
      [SETS[1].click + 18, 470, 930],
      [SETS[2].click - 8, 300, 818],
      [SETS[2].click + 8, 300, 818],
      [exit, 560, 1000],
    ],
    f,
  );
  const pillPress = 1 - 0.07 * Math.sin(Math.PI * Math.min(1, press * 2.2));

  return (
    <Whip f={f} axis="y" outAt={exit} len={10}>
      <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
        {/* flavour floods from the outfit when a look completes */}
        {SETS.map((st, k) => {
          const L = st.land[2];
          const r = interpolate(f, [L - 1, L + 13], [0, 2300], { ...clamp, easing: EASE.out });
          if (r <= 0) return null;
          return (
            <div
              key={k}
              style={{ position: 'absolute', left: RX - r, top: 560 - r, width: r * 2, height: r * 2, borderRadius: 9999, background: st.bg }}
            />
          );
        })}
        {/* shape-layer ring on each completed look */}
        {SETS.map((st, k) => {
          const L = st.land[2];
          const q = prog(f, L, L + 14, EASE.out);
          if (q <= 0 || q >= 1) return null;
          const r = 330 + 260 * q;
          return (
            <div
              key={'r' + k}
              style={{
                position: 'absolute',
                left: RX - r,
                top: 560 - r,
                width: r * 2,
                height: r * 2,
                borderRadius: 9999,
                border: `${4 * (1 - q)}px solid ${C.ink}`,
                opacity: 0.5 * (1 - q),
              }}
            />
          );
        })}

        {[0, 1, 2].map((s) => (
          <Reel key={s} s={s} f={f} />
        ))}

        {/* brand bug */}
        <div style={{ position: 'absolute', left: 120, top: 64, fontFamily: F.display, fontWeight: 700, fontSize: 56, letterSpacing: -1.5, color: C.ink, opacity: prog(f, 0, 8) }}>
          scoop
        </div>

        {/* kinetic copy, swapped on each landing */}
        {COPY.map((c, k) => {
          const next = COPY[k + 1]?.at;
          const out = next !== undefined ? next - 5 : exit + 40;
          if (f < c.at - 2 || f > out + 12) return null;
          return (
            <div key={k} style={{ position: 'absolute', left: 112, top: c.fr.length === 1 ? 330 : 250, color: C.ink }}>
              {c.fr.map((line, j) => (
                <div key={j} style={{ overflow: 'hidden', padding: '6px 20px 14px 8px', margin: '-6px 0 -14px' }}>
                  <Letters
                    text={line}
                    f={f}
                    at={c.at + j * 4}
                    out={next !== undefined ? out + j * 2 : undefined}
                    rot={7}
                    style={{ fontFamily: F.display, fontWeight: 700, fontSize: 168, letterSpacing: -6, lineHeight: 0.98 }}
                  />
                </div>
              ))}
              <div style={{ marginTop: 26, fontFamily: F.arabic, fontWeight: 700, fontSize: 78, color: C.ink, opacity: 0.86 }}>
                <Words text={c.ar} f={f} at={c.at + 6} out={next !== undefined ? out : undefined} rtl />
              </div>
            </div>
          );
        })}

        {/* the real button this whole film is about */}
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 772,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '22px 40px 22px 30px',
            borderRadius: 99,
            background: C.ink,
            color: C.cream,
            fontFamily: F.body,
            fontWeight: 700,
            fontSize: 40,
            transform: `scale(${pillPress * (0.6 + 0.4 * prog(f, 6, 20, EASE.land))})`,
            opacity: prog(f, 6, 12),
            transformOrigin: 'left center',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke={C.cream} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10h5c4 0 6 12 10 12h7M22 18l4 4-4 4M4 22h5c1.6 0 2.8-1.6 3.8-3.4M18.4 13c1-1.7 2-3 3.6-3h4M22 6l4 4-4 4" />
          </svg>
          Shuffle
        </div>
        <Cursor x={cur.x} y={cur.y} press={press} scale={1.6} />
      </AbsoluteFill>
    </Whip>
  );
};
