import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F, FLAVOURS } from '../theme';
import { bf, SHOTS } from '../timeline';
import { clamp, prog } from '../components/ui';

// ---------------------------------------------------------------------------
// 0 · Agency credit — small, centred, like a studio card before a fashion film
export const Credit: React.FC = () => {
  const f = useCurrentFrame();
  const d = SHOTS.credit.to - SHOTS.credit.from;
  const p = prog(f, 4, 34);
  const t = prog(f, 14, 40);
  const out = interpolate(f, [d - 14, d], [1, 0], { ...clamp, easing: EASE.in });
  const blur = interpolate(f, [d - 14, d], [0, 8], clamp);
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ opacity: out, filter: `blur(${blur}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Img
          src={staticFile('img/casacraft-logo.png')}
          style={{
            width: 190,
            opacity: p,
            transform: `translateY(${(1 - p) * 22}px) scale(${0.94 + 0.06 * p})`,
          }}
        />
        <div
          style={{
            marginTop: 30,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            opacity: t,
            transform: `translateY(${(1 - t) * 12}px)`,
            color: C.ink,
          }}
        >
          <span style={{ fontFamily: F.body, fontWeight: 500, fontSize: 32, letterSpacing: 8, textTransform: 'uppercase' }}>
            présente
          </span>
          <span style={{ width: 6, height: 6, borderRadius: 9, background: C.ink, opacity: 0.4 }} />
          <span style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 34, direction: 'rtl' }}>تقدّم</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 1 · Brand open — five gelato swatches land on the beat, gather, the wordmark stamps
export const Brand: React.FC = () => {
  const f = useCurrentFrame();
  const B = (v: number) => bf(6 + v) - bf(6); // local frame of film beat 6+v
  const d = SHOTS.brand.to - SHOTS.brand.from;
  const gather = prog(f, B(4.2), B(5.6), EASE.inOut);
  const stamp = B(6);
  const w = interpolate(f, [stamp - 2, stamp + 12], [1.22, 1], { ...clamp, easing: EASE.out });
  const wo = interpolate(f, [stamp - 2, stamp + 4], [0, 1], clamp);
  const tag = prog(f, B(7), B(7) + 22);
  const tagA = prog(f, B(7) + 5, B(7) + 27);
  // iris: strawberry dot grows to fill frame -> match-cuts into the pink site hero
  const iris = interpolate(f, [d - 14, d], [0, 1], { ...clamp, easing: EASE.in });
  const fadeAll = interpolate(f, [d - 24, d - 12], [1, 0], { ...clamp, easing: EASE.in });
  const restY = 690;
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      {FLAVOURS.map((col, k) => {
        const land = B(k * 0.75);
        const drop = interpolate(f, [land - 16, land], [0, 1], { ...clamp, easing: EASE.land });
        const startX = 960 + (k - 2) * 180;
        const endX = 960 + (k - 2) * 44;
        const x = interpolate(gather, [0, 1], [startX, endX]);
        const size = interpolate(gather, [0, 1], [140, 26]);
        const y = interpolate(gather, [0, 1], [540, restY]);
        const yy = interpolate(drop, [0, 1], [-220, y]);
        const squash = interpolate(f, [land, land + 4, land + 10], [1, 0.84, 1], clamp);
        const isStraw = k === 1;
        const grow = isStraw ? iris * 2800 : 0;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: x - (size + grow) / 2,
              top: yy - (size * squash + grow) / 2,
              width: size + grow,
              height: size * squash + grow + (squash < 1 ? 0 : 0),
              borderRadius: 9999,
              background: col,
              transform: `scaleX(${1 + (1 - squash) * 0.7})`,
              boxShadow: gather < 0.5 && f > land - 16 ? '0 18px 30px rgba(23,20,15,0.10)' : 'none',
              zIndex: isStraw ? 5 : 1,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fadeAll }}>
        <div
          style={{
            fontFamily: F.display,
            fontWeight: 700,
            fontSize: 330,
            letterSpacing: -10,
            color: C.ink,
            transform: `translateY(-70px) scale(${w})`,
            opacity: wo,
            lineHeight: 1,
          }}
        >
          scoop
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fadeAll }}>
        <div style={{ position: 'absolute', top: 772, width: '100%', textAlign: 'center', color: C.ink }}>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${(1 - tag) * 110}%)`, fontFamily: F.display, fontWeight: 600, fontSize: 60, letterSpacing: -0.4 }}>
              La mode, parfum gelato.
            </div>
          </div>
          <div style={{ overflow: 'hidden', marginTop: 8, paddingBottom: 8 }}>
            <div
              style={{
                transform: `translateY(${(1 - tagA) * 110}%)`,
                fontFamily: F.arabic,
                fontWeight: 600,
                fontSize: 56,
                direction: 'rtl',
                color: C.inkSoft,
              }}
            >
              الموضة بنكهة الجيلاتو
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
