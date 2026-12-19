import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE, F } from '../theme';
import { Phone, prog } from '../components/ui';
import { Letters, Whip, Words } from './fx';
import { lb } from './timeline';

// MOBILE + PROOF: real phone footage, the three purchase-blockers removed on the beat
// (delivery, cash on delivery, exchanges), then a real customer quote from the site.
const Icon: React.FC<{ kind: string }> = ({ kind }) => {
  const p = { fill: 'none', stroke: C.ink, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg width={54} height={54} viewBox="0 0 32 32">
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
        </g>
      )}
      {kind === 'swap' && (
        <g {...p}>
          <path d="M6 11h18l-4-4M26 21H8l4 4" />
        </g>
      )}
    </svg>
  );
};

const Star: React.FC<{ q: number }> = ({ q }) => (
  <svg width={34} height={34} viewBox="0 0 24 24" style={{ transform: `scale(${0.3 + 0.7 * q}) rotate(${(1 - q) * -40}deg)`, opacity: q }}>
    <path d="M12 2.2l2.9 6.4 7 .7-5.3 4.7 1.6 6.9L12 17.3l-6.2 3.6 1.6-6.9L2.1 9.3l7-.7z" fill={C.ink} />
  </svg>
);

const SERVICES = [
  { icon: 'truck', fr: 'Livraison offerte dès 1\u00a0500\u00a0DH', ar: 'توصيل مجاني من 1500 درهم', x: 90, y: 318, beat: 40, tint: C.pistachio },
  { icon: 'cash', fr: 'Paiement à la livraison', ar: 'الدفع عند الاستلام', x: 1190, y: 318, beat: 42, tint: C.lemon },
  { icon: 'swap', fr: 'Échange facile sous 7\u00a0jours', ar: 'استبدال سهل خلال 7 أيام', x: 90, y: 620, beat: 44, tint: C.blueberry },
];

const cardStyle = (p: number, left: boolean): React.CSSProperties => ({
  position: 'absolute',
  width: 640,
  boxSizing: 'border-box',
  borderRadius: 30,
  background: C.white,
  boxShadow: '0 24px 50px rgba(23,20,15,0.10)',
  opacity: Math.min(1, p * 1.6),
  transform: `translateX(${(1 - p) * (left ? -120 : 120)}px) scale(${0.86 + 0.14 * p}) rotate(${(1 - p) * (left ? -4 : 4)}deg)`,
});

export const Mobile: React.FC = () => {
  const f = useCurrentFrame();
  const ph = prog(f, 2, 24, EASE.out);
  const rv = lb('mobile', 46);
  const rp = prog(f, rv - 10, rv + 6, EASE.land);
  return (
    <Whip f={f} axis="y" inAt={0}>
      <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            left: 960 - 440,
            top: 120,
            width: 880,
            height: 880,
            borderRadius: 9999,
            background: `radial-gradient(closest-side, ${C.apricot}, rgba(247,243,236,0))`,
            opacity: ph,
          }}
        />
        <div style={{ position: 'absolute', top: 52, width: '100%', textAlign: 'center', color: C.ink }}>
          <div style={{ overflow: 'hidden', paddingBottom: 6 }}>
            <Letters text="Votre boutique, dans la poche." f={f} at={6} stagger={0.6} dur={10} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 70, letterSpacing: -1.4 }} />
          </div>
          <div style={{ fontFamily: F.arabic, fontWeight: 600, fontSize: 52, color: C.inkSoft, marginTop: 4 }}>
            <Words text="متجركم في جيبكم" f={f} at={14} rtl />
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 960 - 190,
            top: 262,
            transform: `translateY(${(1 - ph) * 760}px) rotate(${(1 - ph) * 7}deg)`,
          }}
        >
          <Phone width={380}>
            <Sequence from={-10} layout="none">
              <OffthreadVideo src={staticFile('footage/mobile.mp4')} muted style={{ width: '100%', height: '100%' }} />
            </Sequence>
          </Phone>
        </div>
        {SERVICES.map((s, i) => {
          const b = lb('mobile', s.beat);
          const p = prog(f, b - 10, b + 6, EASE.land);
          return (
            <div key={i} style={{ ...cardStyle(p, s.x < 960), left: s.x, top: s.y, padding: '26px 30px', display: 'flex', gap: 22, alignItems: 'center' }}>
              <div style={{ width: 84, height: 84, flex: 'none', borderRadius: 24, background: s.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * prog(f, b - 4, b + 8, EASE.land)})` }}>
                <Icon kind={s.icon} />
              </div>
              <div style={{ color: C.ink }}>
                <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 33, lineHeight: 1.15 }}>{s.fr}</div>
                <div style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 32, direction: 'rtl', textAlign: 'left', whiteSpace: 'nowrap', marginTop: 8, color: C.inkSoft }}>{s.ar}</div>
              </div>
            </div>
          );
        })}
        {/* real customer quote from the site */}
        <div style={{ ...cardStyle(rp, false), left: 1190, top: 620, padding: '26px 32px', color: C.ink }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {[0, 1, 2, 3, 4].map((k) => (
              <Star key={k} q={prog(f, rv - 2 + k * 2, rv + 8 + k * 2, EASE.land)} />
            ))}
          </div>
          <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 34, marginTop: 14, letterSpacing: -0.4, whiteSpace: 'nowrap' }}>« La veste tombe parfaitement. »</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10 }}>
            <span style={{ fontFamily: F.body, fontWeight: 500, fontSize: 26, color: C.inkSoft }}>Amira · Casablanca</span>
            <span style={{ fontFamily: F.arabic, fontWeight: 500, fontSize: 30, color: C.inkSoft, direction: 'rtl' }}>السترة مقاسها مثالي</span>
          </div>
        </div>
      </AbsoluteFill>
    </Whip>
  );
};
