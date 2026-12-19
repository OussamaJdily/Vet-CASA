import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F, FLAVOURS } from '../theme';
import { clamp, Cursor, prog } from '../components/ui';
import { pathAt, pressAt } from '../components/footage';
import { mulberry32 } from '../components/rand';
import { Letters, shake, Words } from './fx';
import { lb, len } from './timeline';

// ---------------------------------------------------------------- 3 verbs on the music dip
const VERBS = [
  { fr: 'Choisissez.', ar: 'اختاروا.', col: C.pistachio },
  { fr: 'Commandez.', ar: 'اطلبوا.', col: C.strawberry },
  { fr: 'Portez.', ar: 'البسوا.', col: C.lemon },
];
export const Verbs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}>
      {VERBS.map((v, i) => {
        const at = lb('words', 48 + i);
        const bar = prog(f, at + 2, at + 12, EASE.inOut);
        return (
          <div key={i} style={{ position: 'absolute', left: 150, right: 150, top: 150 + i * 270, height: 230 }}>
            <div style={{ position: 'absolute', left: 0, bottom: 34, overflow: 'hidden', padding: '6px 20px 12px 6px' }}>
              <Letters text={v.fr} f={f} at={at} stagger={0.9} dur={9} rot={6} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 176, letterSpacing: -6, lineHeight: 1, color: C.cream }} />
            </div>
            <div style={{ position: 'absolute', right: 0, bottom: 44, fontFamily: F.arabic, fontWeight: 700, fontSize: 104, color: v.col }}>
              <Words text={v.ar} f={f} at={at + 3} rtl />
            </div>
            <div style={{ position: 'absolute', left: 6, bottom: 14, height: 10, width: `${bar * 100}%`, borderRadius: 9, background: v.col }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- OUTRO + call to action
const PIECES = [
  { img: 'corduroy-jacket', x: 300, y: 262, w: 236 },
  { img: 'cable-crewneck', x: 640, y: 150, w: 176 },
  { img: 'tailored-blazer', x: 1290, y: 150, w: 160 },
  { img: 'boucle-jacket', x: 1630, y: 262, w: 262 },
  { img: 'fluid-wide-trousers', x: 150, y: 650, w: 128 },
  { img: 'pleated-maxi-skirt', x: 1775, y: 650, w: 196 },
  { img: 'burgundy-loafer', x: 310, y: 965, w: 268 },
  { img: 'patent-loafer', x: 1610, y: 965, w: 284 },
];
const LAND = [6, 14, 21, 27, 32, 36, 39, 42];

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const d = len('outro');
  const sh = shake(f, 4, 16, 16); // slam #2 (mix peak)
  const cta = lb('outro', 54);
  const click = lb('outro', 56);
  const perks = lb('outro', 57);
  const addr = lb('outro', 58);
  const pill = prog(f, cta - 6, cta + 8, EASE.land);
  const press = pressAt([click], f, 16);
  const pillScale = (0.5 + 0.5 * pill) * (1 - 0.06 * Math.sin(Math.PI * Math.min(1, press * 2.2)));
  const kick = interpolate(f, [4, 6, 16], [0, 1, 0], clamp);
  const out = interpolate(f, [d - 10, d], [1, 0], { ...clamp, easing: EASE.in });
  const cur = pathAt(
    [
      [click - 22, 1500, 1120],
      [click - 3, 1060, 606],
      [click + 8, 1060, 606],
      [click + 30, 1760, 1180],
    ],
    f,
  );
  return (
    <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: out, filter: out < 1 ? `blur(${(1 - out) * 10}px)` : undefined, transform: `translate(${sh.x}px, ${sh.y}px) scale(${sh.s * (1 + 0.03 * prog(f, 0, d, EASE.inOut))})` }}>
        {PIECES.map((p, i) => {
          const r = mulberry32(i * 97 + 13);
          const t = LAND[i];
          const q = interpolate(f, [t - 14, t], [0, 1], { ...clamp, easing: EASE.land });
          const dx = p.x - 960;
          const dy = p.y - 540;
          const l = Math.hypot(dx, dy) || 1;
          const x = p.x + (dx / l) * (1300 * (1 - q) + 16 * kick);
          const y = p.y + (dy / l) * (1300 * (1 - q) + 16 * kick);
          const rot = (r() * 2 - 1) * 30 * (1 - q) + (r() * 2 - 1) * 5;
          const bob = Math.sin((f - t) / 20 + i) * 3 * q;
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
        {/* wordmark */}
        <div style={{ position: 'absolute', top: 236, width: '100%', textAlign: 'center' }}>
          <Letters text="scoop" f={f} at={0} stagger={1.5} dur={9} dy={-130} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 270, letterSpacing: -9, lineHeight: 1, color: C.ink }} />
        </div>
        {/* CTA */}
        <div style={{ position: 'absolute', top: 548, width: '100%', display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 26,
              padding: '24px 46px',
              borderRadius: 99,
              background: C.ink,
              color: C.cream,
              transform: `scale(${pillScale})`,
              opacity: pill > 0 ? 1 : 0,
              boxShadow: '0 26px 50px rgba(23,20,15,0.22)',
            }}
          >
            <span style={{ fontFamily: F.body, fontWeight: 700, fontSize: 46 }}>Commandez maintenant</span>
            <span style={{ width: 2, height: 44, background: 'rgba(247,243,236,0.3)' }} />
            <span style={{ fontFamily: F.arabic, fontWeight: 700, fontSize: 44, direction: 'rtl' }}>اطلبوا الآن</span>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>
        </div>
        {/* confetti in flavour colours when the CTA is pressed */}
        {Array.from({ length: 18 }).map((_, i) => {
          const q = prog(f, click, click + 30, EASE.out);
          if (q <= 0 || q >= 1) return null;
          const r = mulberry32(i * 31 + 7);
          const a = (i / 18) * Math.PI * 2 + r() * 0.3;
          const dist = 260 + r() * 220;
          const sz = 20 + r() * 16;
          return (
            <div
              key={'c' + i}
              style={{
                position: 'absolute',
                left: 960 + Math.cos(a) * dist * q * 1.6 - sz / 2,
                top: 600 + Math.sin(a) * dist * q * 0.9 + 140 * q * q - sz / 2,
                width: sz,
                height: sz,
                borderRadius: i % 3 ? 99 : 4,
                background: FLAVOURS[i % 5],
                opacity: 1 - q ** 3,
                transform: `rotate(${q * 300}deg)`,
              }}
            />
          );
        })}
        {/* perks + address */}
        <div style={{ position: 'absolute', top: 688, width: '100%', textAlign: 'center', color: C.ink }}>
          <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 34 }}>
            <Words text="Livraison offerte dès 1 500 DH · Paiement à la livraison" f={f} at={perks} stagger={1.2} />
          </div>
          <div style={{ fontFamily: F.arabic, fontWeight: 600, fontSize: 32, marginTop: 8, color: C.inkSoft }}>
            <Words text="توصيل مجاني من 1500 درهم · الدفع عند الاستلام" f={f} at={perks + 4} stagger={1.2} rtl />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, marginTop: 34, fontSize: 30, color: C.inkSoft, opacity: prog(f, addr, addr + 12), transform: `translateY(${(1 - prog(f, addr, addr + 12)) * 14}px)` }}>
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke={C.inkSoft} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 28s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
              <circle cx="16" cy="13" r="3.2" />
            </svg>
            <span style={{ fontFamily: F.body, fontWeight: 500, marginLeft: -22 }}>Boulevard d’Anfa, Casablanca</span>
            <span style={{ width: 6, height: 6, borderRadius: 9, background: C.inkSoft, opacity: 0.5 }} />
            <span style={{ fontFamily: F.arabic, fontWeight: 500, direction: 'rtl' }}>شارع أنفا، الدار البيضاء</span>
          </div>
        </div>
        {f >= click - 22 && f < click + 31 ? <Cursor x={cur.x} y={cur.y} press={press} scale={1.6} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- agency sign-off, small
export const Sign: React.FC = () => {
  const f = useCurrentFrame();
  const d = len('sign');
  const p = prog(f, 2, 18);
  const t = prog(f, 8, 22);
  const out = interpolate(f, [d - 14, d - 1], [1, 0], { ...clamp, easing: EASE.in });
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center', justifyContent: 'center', opacity: out }}>
      <Img src={staticFile('img/casacraft-logo.png')} style={{ width: 150, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }} />
      <div style={{ marginTop: 28, textAlign: 'center', color: C.ink, opacity: t, transform: `translateY(${(1 - t) * 10}px)` }}>
        <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 26, letterSpacing: 6, textTransform: 'uppercase' }}>Réalisé par CasaCraft</div>
        <div style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 28, marginTop: 10, color: C.inkSoft }}>من إنجاز كازا كرافت</div>
      </div>
    </AbsoluteFill>
  );
};
