import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { bf, dur } from '../timeline';
import { clamp, prog } from '../components/ui';
import { mulberry32 } from '../components/rand';

// ---------------------------------------------------------------------------
// 9 · Outro "group photo": the collection flies in and frames the wordmark
const PIECES = [
  { img: 'corduroy-jacket', x: 300, y: 250, w: 250 },
  { img: 'cable-crewneck', x: 690, y: 175, w: 205 },
  { img: 'tailored-blazer', x: 1240, y: 180, w: 190 },
  { img: 'boucle-jacket', x: 1630, y: 250, w: 270 },
  { img: 'fluid-wide-trousers', x: 150, y: 650, w: 140 },
  { img: 'pleated-maxi-skirt', x: 1780, y: 650, w: 200 },
  { img: 'burgundy-loafer', x: 470, y: 930, w: 250 },
  { img: 'bow-ballet-flat', x: 790, y: 960, w: 230 },
  { img: 'patent-loafer', x: 1150, y: 960, w: 250 },
  { img: 'kitten-slingback', x: 1480, y: 925, w: 230 },
];
// accelerating "deal": gaps shrink as the pile fills (R2)
const LAND = [0, 9, 17, 24, 30, 35, 39, 42, 45, 47].map((x) => x + 12);

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const B = (v: number) => bf(88 + v) - bf(88);
  const slam = B(4);
  const ws = interpolate(f, [slam - 3, slam + 9], [1.45, 1], { ...clamp, easing: EASE.out });
  const wo = interpolate(f, [slam - 3, slam + 2], [0, 1], clamp);
  const kick = interpolate(f, [slam, slam + 2, slam + 12], [0, 1, 0], clamp); // pieces recoil on the slam
  const url = prog(f, B(5), B(5) + 20, EASE.land);
  const addr = prog(f, B(6), B(6) + 20);
  const addrA = prog(f, B(6) + 5, B(6) + 25);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      {PIECES.map((p, i) => {
        const r = mulberry32(i * 97 + 13);
        const t = LAND[i];
        const q = interpolate(f, [t - 16, t], [0, 1], { ...clamp, easing: EASE.land });
        const dx = p.x - 960;
        const dy = p.y - 540;
        const len = Math.hypot(dx, dy) || 1;
        const fly = 1300;
        const x = p.x + (dx / len) * fly * (1 - q) + (dx / len) * 14 * kick;
        const y = p.y + (dy / len) * fly * (1 - q) + (dy / len) * 14 * kick;
        const rot = (r() * 2 - 1) * 28 * (1 - q) + (r() * 2 - 1) * 5;
        const bob = Math.sin((f - t) / 22 + i) * 3 * q;
        return (
          <Img
            key={p.img}
            src={staticFile(`img/${p.img}.png`)}
            style={{
              position: 'absolute',
              left: x - p.w / 2,
              top: y + bob,
              width: p.w,
              transform: `translateY(-50%) rotate(${rot}deg)`,
              filter: 'drop-shadow(0 22px 26px rgba(23,20,15,0.16))',
            }}
          />
        );
      })}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontFamily: F.display,
            fontWeight: 700,
            fontSize: 300,
            letterSpacing: -9,
            lineHeight: 1,
            color: C.ink,
            transform: `translateY(-80px) scale(${ws})`,
            opacity: wo,
          }}
        >
          scoop
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 648, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '20px 40px',
            borderRadius: 99,
            background: C.ink,
            color: C.cream,
            fontFamily: F.body,
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: 0.2,
            opacity: url > 0 ? 1 : 0,
            transform: `scale(${0.7 + 0.3 * url})`,
          }}
        >
          scoop-casablanca.vercel.app
        </div>
      </div>
      <div style={{ position: 'absolute', top: 776, width: '100%', textAlign: 'center', color: C.ink }}>
        <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 36, opacity: addr, transform: `translateY(${(1 - addr) * 12}px)` }}>
          Boulevard d’Anfa · Casablanca
        </div>
        <div
          style={{
            fontFamily: F.arabic,
            fontWeight: 500,
            fontSize: 36,
            direction: 'rtl',
            marginTop: 6,
            color: C.inkSoft,
            opacity: addrA,
            transform: `translateY(${(1 - addrA) * 12}px)`,
          }}
        >
          شارع أنفا · الدار البيضاء
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 10 · Sign-off — the agency mark, small, the way studios close a film
export const Sign: React.FC = () => {
  const f = useCurrentFrame();
  const d = dur('sign');
  const p = prog(f, 4, 30);
  const t = prog(f, 12, 36);
  const ta = prog(f, 17, 41);
  const out = interpolate(f, [d - 22, d - 2], [1, 0], { ...clamp, easing: EASE.in });
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center', justifyContent: 'center', opacity: out }}>
      <Img src={staticFile('img/casacraft-logo.png')} style={{ width: 170, opacity: p, transform: `translateY(${(1 - p) * 18}px)` }} />
      <div style={{ marginTop: 34, textAlign: 'center', color: C.ink }}>
        <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 32, letterSpacing: 6, textTransform: 'uppercase', opacity: t }}>
          Réalisé par CasaCraft
        </div>
        <div style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 34, direction: 'rtl', marginTop: 12, color: C.inkSoft, opacity: ta }}>
          من إنجاز كازا كرافت
        </div>
      </div>
    </AbsoluteFill>
  );
};
