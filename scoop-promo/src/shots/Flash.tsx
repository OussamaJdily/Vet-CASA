import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { bf } from '../timeline';
import { clamp, prog } from '../components/ui';

// 5 · The drop: four real looks from the store, one per two beats.
const LOOKS = [
  { name: 'Blueberry', ar: 'توت أزرق', bg: C.blueberry, img: 'look-blueberry', price: '7 480 DH', items: ['tailored-blazer', 'silk-wide-trousers', 'polished-derby'] },
  { name: 'Strawberry', ar: 'فراولة', bg: C.strawberry, img: 'look-strawberry', price: '8 140 DH', items: ['boucle-jacket', 'tweed-mini-skirt', 'bow-ballet-flat'] },
  { name: 'Pistachio', ar: 'فستق', bg: C.pistachio, img: 'look-pistachio', price: '7 150 DH', items: ['corduroy-jacket', 'fluid-wide-trousers', 'burgundy-loafer'] },
  { name: 'Lemon', ar: 'ليمون', bg: C.lemon, img: 'look-lemon', price: '6 380 DH', items: ['cable-crewneck', 'ecru-wide-trousers', 'patent-loafer'] },
];

const Card: React.FC<{ i: number; local: number; len: number }> = ({ i, local, len }) => {
  const L = LOOKS[i];
  const wipe = prog(local, 0, 7, EASE.inOut);
  const ph = prog(local, 1, 15, EASE.land);
  const nm = prog(local, 2, 14, EASE.out);
  const ar = prog(local, 5, 17, EASE.out);
  const pr = prog(local, 8, 18, EASE.out);
  const drift = interpolate(local, [0, len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ clipPath: `inset(${(1 - wipe) * 100}% 0 0 0)`, background: L.bg }}>
      {/* giant flavour name, left */}
      <div style={{ position: 'absolute', left: 132, top: 268, color: C.ink }}>
        <div style={{ overflow: 'hidden', paddingBottom: 10 }}>
          <div
            style={{
              fontFamily: F.display,
              fontWeight: 700,
              fontSize: 184,
              letterSpacing: -6,
              lineHeight: 1,
              transform: `translateY(${(1 - nm) * 105}%) translateX(${-drift * 14}px)`,
            }}
          >
            {L.name}
          </div>
        </div>
        <div style={{ overflow: 'hidden', marginTop: 14, paddingBottom: 12 }}>
          <div
            style={{
              fontFamily: F.arabic,
              fontWeight: 700,
              fontSize: 96,
              direction: 'rtl',
              textAlign: 'left',
              transform: `translateY(${(1 - ar) * 110}%)`,
            }}
          >
            {L.ar}
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '16px 30px',
            borderRadius: 99,
            background: C.ink,
            color: C.cream,
            opacity: pr,
            transform: `translateY(${(1 - pr) * 20}px)`,
          }}
        >
          <span style={{ fontFamily: F.body, fontWeight: 500, fontSize: 34, opacity: 0.75 }}>Le look</span>
          <span style={{ fontFamily: F.body, fontWeight: 700, fontSize: 40 }}>{L.price}</span>
        </div>
      </div>
      {/* real look photo from the store */}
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
          transform: `translateY(${(1 - ph) * 260}px) rotate(${(1 - ph) * 5 - 1.5}deg)`,
        }}
      >
        <Img
          src={staticFile(`img/${L.img}.png`)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 - 0.06 * drift})` }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const starts = LOOKS.map((_, i) => bf(48 + i * 2) - bf(48));
  const end = bf(56) - bf(48);
  // the drop: one whole-frame punch (big slam #1)
  const punch = interpolate(f, [0, 3, 14], [1.07, 1.07, 1], { ...clamp, easing: EASE.out });
  return (
    <AbsoluteFill style={{ background: C.cream, transform: `scale(${punch})` }}>
      {starts.map((s, i) => {
        const next = i < starts.length - 1 ? starts[i + 1] : end;
        if (f < s || f >= next + 8) return null;
        return <Card key={i} i={i} local={f - s} len={next - s} />;
      })}
    </AbsoluteFill>
  );
};
