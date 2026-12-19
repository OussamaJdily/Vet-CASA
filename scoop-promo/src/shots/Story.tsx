import React from 'react';
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { bf, dur, SHOTS } from '../timeline';
import { BrowserWindow, Caption, clamp, Cursor, Phone, prog } from '../components/ui';
import { Meta, pathAt, pressAt, toLocal } from '../components/footage';
import counterMeta from '../../public/footage/counter.json';

// ---------------------------------------------------------------------------
// 6 · "Today at the counter" — real clicks on the flavour tabs, window in 3D
const CTR_RATE = 1;
export const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const d = dur('counter');
  const W = 1360;
  const ws = W / 1920;
  const meta = counterMeta as Meta;
  const clicks = meta.clicks.map((c) => toLocal(c.f, CTR_RATE));
  const keys: [number, number, number][] = [[0, 760, 900]];
  meta.clicks.forEach((c, i) => {
    keys.push([clicks[i] - 12, c.x + 4, c.y + 6]);
    keys.push([clicks[i] + 8, c.x + 4, c.y + 6]);
  });
  keys.push([d, 1500, 860]);
  const cur = pathAt(keys, f);
  const enter = prog(f, 0, 26, EASE.out);
  const rotY = interpolate(f, [0, d], [-16, -7], { ...clamp, easing: EASE.inOut });
  const s = interpolate(f, [0, d], [0.94, 1.02], { ...clamp, easing: EASE.inOut });
  return (
    <AbsoluteFill style={{ background: C.cream, perspective: 2600 }}>
      <div
        style={{
          position: 'absolute',
          left: (1920 - W) / 2,
          top: 22,
          transform: `translateY(${(1 - enter) * 120}px) rotateY(${rotY}deg) rotateX(3deg) scale(${s})`,
          transformOrigin: '50% 50%',
          opacity: enter,
        }}
      >
        <BrowserWindow width={W}>
          <Sequence from={0} layout="none">
            <OffthreadVideo src={staticFile('footage/counter.mp4')} playbackRate={CTR_RATE} muted style={{ width: '100%', height: '100%' }} />
          </Sequence>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${ws})`, transformOrigin: '0 0' }}>
            <Cursor x={cur.x} y={cur.y} press={pressAt(clicks, f, 16)} scale={1.3} />
          </div>
        </BrowserWindow>
      </div>
      <Caption kicker="Today at the counter" fr="Le look entier, prêt à porter." ar="إطلالة جاهزة بالكامل" dur={d} delay={10} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 7 · Reviews — real receipts from the store + one quote set large
const Stars: React.FC<{ n: number; size: number; p: number }> = ({ n, size, p }) => (
  <div style={{ display: 'flex', gap: size * 0.22 }}>
    {Array.from({ length: n }).map((_, i) => {
      const q = Math.max(0, Math.min(1, p * n - i));
      return (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ transform: `scale(${0.4 + 0.6 * q})`, opacity: q }}>
          <path d="M12 2.2l2.9 6.4 7 .7-5.3 4.7 1.6 6.9L12 17.3l-6.2 3.6 1.6-6.9L2.1 9.3l7-.7z" fill={C.ink} />
        </svg>
      );
    })}
  </div>
);

export const Till: React.FC = () => {
  const f = useCurrentFrame();
  const d = dur('till');
  const W = 1130;
  const enter = prog(f, 0, 24, EASE.out);
  const out = interpolate(f, [d - 8, d], [1, 0], clamp);
  const k = prog(f, 10, 28);
  const q1 = prog(f, 16, 36);
  const q2 = prog(f, 24, 44);
  const st = prog(f, 34, 58, EASE.out);
  const nm = prog(f, 44, 62);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: (1080 - (64 * W) / 1920 - (W * 9) / 16) / 2,
          transform: `translateX(${(1 - enter) * -160}px) scale(${1 + 0.03 * prog(f, 0, d, EASE.inOut)})`,
          opacity: enter * out,
        }}
      >
        <BrowserWindow width={W}>
          <Sequence from={-50} layout="none">
            <OffthreadVideo src={staticFile('footage/till.mp4')} playbackRate={0.8} muted style={{ width: '100%', height: '100%' }} />
          </Sequence>
        </BrowserWindow>
      </div>
      <div style={{ position: 'absolute', left: 1280, top: 250, width: 580, color: C.ink, opacity: out }}>
        <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 32, opacity: 0.62 * k, transform: `translateY(${(1 - k) * 14}px)` }}>
          Overheard at the till
        </div>
        <div style={{ overflow: 'hidden', marginTop: 18 }}>
          <div
            style={{
              fontFamily: F.display,
              fontWeight: 600,
              fontSize: 66,
              lineHeight: 1.05,
              letterSpacing: -0.8,
              transform: `translateY(${(1 - q1) * 105}%)`,
            }}
          >
            « La veste tombe parfaitement. »
          </div>
        </div>
        <div style={{ overflow: 'hidden', marginTop: 18, paddingBottom: 8 }}>
          <div
            style={{
              fontFamily: F.arabic,
              fontWeight: 600,
              fontSize: 52,
              direction: 'rtl',
              textAlign: 'left',
              whiteSpace: 'nowrap',
              color: C.inkSoft,
              transform: `translateY(${(1 - q2) * 110}%)`,
            }}
          >
            السترة مقاسها مثالي
          </div>
        </div>
        <div style={{ marginTop: 34 }}>
          <Stars n={5} size={44} p={st} />
        </div>
        <div style={{ marginTop: 22, fontFamily: F.body, fontWeight: 500, fontSize: 34, opacity: nm, transform: `translateY(${(1 - nm) * 12}px)` }}>
          Amira · Casablanca
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 8 · Mobile + services — phone with real mobile footage, four promises on the beat
const Icon: React.FC<{ kind: string }> = ({ kind }) => {
  const p = { fill: 'none', stroke: C.ink, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg width={56} height={56} viewBox="0 0 32 32">
      {kind === 'truck' && (
        <g {...p}>
          <path d="M3 8h15v13H3zM18 13h6l4 4v4h-10" />
          <circle cx="9" cy="23" r="2.6" fill={C.white} />
          <circle cx="23" cy="23" r="2.6" fill={C.white} />
        </g>
      )}
      {kind === 'cash' && (
        <g {...p}>
          <rect x="3" y="8" width="26" height="16" rx="3" />
          <circle cx="16" cy="16" r="3.6" />
          <path d="M7 12v0M25 20v0" />
        </g>
      )}
      {kind === 'swap' && (
        <g {...p}>
          <path d="M6 11h18l-4-4M26 21H8l4 4" />
        </g>
      )}
      {kind === 'pin' && (
        <g {...p}>
          <path d="M16 28s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
          <circle cx="16" cy="13" r="3.2" />
        </g>
      )}
    </svg>
  );
};

const SERVICES = [
  { icon: 'truck', fr: 'Livraison offerte dès 1\u00a0500\u00a0DH', ar: 'توصيل مجاني من 1500 درهم', x: 80, y: 330, beat: 2 },
  { icon: 'cash', fr: 'Paiement à la livraison', ar: 'الدفع عند الاستلام', x: 1200, y: 330, beat: 4 },
  { icon: 'swap', fr: 'Échange facile sous 7\u00a0jours', ar: 'استبدال سهل خلال 7 أيام', x: 80, y: 640, beat: 6 },
  { icon: 'pin', fr: 'Fabriqué au Maroc', ar: 'صُنع في المغرب', x: 1200, y: 640, beat: 8 },
];

export const Mobile: React.FC = () => {
  const f = useCurrentFrame();
  const d = dur('mobile');
  const B = (v: number) => bf(76 + v) - bf(76);
  const ph = prog(f, 0, 30, EASE.out);
  const out = interpolate(f, [d - 10, d], [1, 0], clamp);
  const h1 = prog(f, 4, 24);
  const h2 = prog(f, 9, 29);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <div
        style={{
          position: 'absolute',
          left: 960 - 420,
          top: 140,
          width: 840,
          height: 840,
          borderRadius: 9999,
          background: `radial-gradient(closest-side, ${C.apricot}, rgba(247,243,236,0))`,
          opacity: ph,
        }}
      />
      <div style={{ position: 'absolute', top: 54, width: '100%', textAlign: 'center', color: C.ink, opacity: out }}>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 64, letterSpacing: -0.5, transform: `translateY(${(1 - h1) * 110}%)` }}>
            Votre boutique, dans la poche.
          </div>
        </div>
        <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
          <div style={{ fontFamily: F.arabic, fontWeight: 600, fontSize: 54, direction: 'rtl', color: C.inkSoft, transform: `translateY(${(1 - h2) * 110}%)` }}>
            متجركم في جيبكم
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 960 - 190,
          top: 250,
          transform: `translateY(${(1 - ph) * 700 + (1 - out) * 40}px) rotate(${(1 - ph) * 6}deg)`,
          opacity: out,
        }}
      >
        <Phone width={380}>
          <Sequence from={-10} layout="none">
            <OffthreadVideo src={staticFile('footage/mobile.mp4')} muted style={{ width: '100%', height: '100%' }} />
          </Sequence>
        </Phone>
      </div>
      {SERVICES.map((s, i) => {
        const p = prog(f, B(s.beat) - 10, B(s.beat) + 6, EASE.land);
        const left = s.x < 960;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: s.x,
              top: s.y,
              width: 640,
              boxSizing: 'border-box',
              padding: '26px 30px',
              borderRadius: 30,
              background: C.white,
              boxShadow: '0 24px 50px rgba(23,20,15,0.10)',
              display: 'flex',
              gap: 22,
              alignItems: 'center',
              opacity: Math.min(1, p * 1.4) * out,
              transform: `translateX(${(1 - p) * (left ? -90 : 90)}px) scale(${0.9 + 0.1 * p})`,
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                flex: 'none',
                borderRadius: 24,
                background: [C.pistachio, C.lemon, C.blueberry, C.strawberry][i],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon kind={s.icon} />
            </div>
            <div style={{ color: C.ink }}>
              <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 33, lineHeight: 1.15 }}>{s.fr}</div>
              <div style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 32, direction: 'rtl', textAlign: 'left', whiteSpace: 'nowrap', marginTop: 8, color: C.inkSoft }}>
                {s.ar}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
