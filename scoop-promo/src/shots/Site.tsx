import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { C, EASE } from '../theme';
import { SHOTS } from '../timeline';
import { BrowserWindow, Caption, clamp, Cursor, prog } from '../components/ui';
import { Meta, pathAt, pressAt, toLocal, trailAt } from '../components/footage';
import flavMeta from '../../public/footage/flav.json';

// ---------------------------------------------------------------------------
// 2–4 · One persistent browser window. Real captured footage of the live store:
// hero outfit Shuffle  ->  "Pick a flavour" accordion  ->  "Fresh off the rail".
const WIN_W = 1440;
const WS = WIN_W / 1920; // footage px -> window px
const BAR = 64 * WS;
const WIN_H = BAR + (WIN_W * 9) / 16;
const WIN_LEFT = (1920 - WIN_W) / 2;
const WIN_TOP = 34;
const CONTENT_CX = 960;
const CONTENT_CY = WIN_TOP + BAR + (WIN_W * 9) / 32;

const S1 = SHOTS.flav.from - SHOTS.hero.from; // local switch frames
const S2 = SHOTS.rail.from - SHOTS.hero.from;
const END = SHOTS.rail.to - SHOTS.hero.from;
const SW = 14; // content switch length

const HERO_RATE = 1; // real-time: the Shuffle spin is the site's own 2.3 s GSAP animation
const HERO_DELAY = 14; // footage starts once the pull-out is under way (poster frame before)
const FLAV_RATE = 0.92;
const RAIL_RATE = 0.6;
const RAIL_SKIP = 50; // comp frames of the rail clip skipped (it opens on the flavour grid)
export const HERO_CLICKS = [50, 250].map((c) => HERO_DELAY + toLocal(c, HERO_RATE));
const SHUFFLE = { x: 95, y: 1026 };

export const SiteWindow: React.FC = () => {
  const f = useCurrentFrame();

  // camera: match-cut pull-out from the pink hero, then slow pushes per section
  const pull = prog(f, 4, 46, EASE.inOut);
  let s = interpolate(pull, [0, 1], [1.37, 1]);
  let tx = 0;
  let ty = interpolate(pull, [0, 1], [540 - CONTENT_CY, 0]);
  const push1 = prog(f, 56, S1 - 6, EASE.inOut);
  s *= 1 + 0.07 * push1;
  tx += 46 * push1;
  ty += -26 * push1;
  const back = prog(f, S1 - 16, S1 + 8, EASE.inOut);
  s = interpolate(back, [0, 1], [s, 1.0]);
  tx = interpolate(back, [0, 1], [tx, 0]);
  ty = interpolate(back, [0, 1], [ty, 0]);
  const push2 = prog(f, S1 + 8, S2, EASE.inOut);
  s *= 1 + 0.05 * push2 * (1 - prog(f, S2 - 10, S2 + 6, EASE.inOut));
  const drift = prog(f, S2, END, EASE.inOut);
  tx += interpolate(drift, [0, 1], [24, -24]) * prog(f, S2 - 8, S2 + 8);
  s *= 1 + 0.035 * drift;

  // content switches like a page scroll
  const sw1 = prog(f, S1 - SW, S1, EASE.inOut);
  const sw2 = prog(f, S2 - SW, S2, EASE.inOut);
  const H = (WIN_W * 9) / 16;
  const layer = (offset: number): React.CSSProperties => ({
    position: 'absolute',
    inset: 0,
    transform: `translateY(${offset * H}px)`,
  });

  // soft flavour glow behind the window, changes per section
  const glow = f < S1 - 6 ? C.strawberry : f < S2 - 6 ? C.pistachio : C.blueberry;

  // cursor positions (window-content px)
  const heroCursor = pathAt(
    [
      [10, 640, 760],
      [HERO_CLICKS[0] - 6, SHUFFLE.x + 6, SHUFFLE.y + 4],
      [HERO_CLICKS[0] + 16, SHUFFLE.x + 6, SHUFFLE.y + 4],
      [HERO_CLICKS[0] + 50, 430, 930],
      [HERO_CLICKS[1] - 26, 430, 930],
      [HERO_CLICKS[1] - 4, SHUFFLE.x + 6, SHUFFLE.y + 4],
      [HERO_CLICKS[1] + 22, SHUFFLE.x + 6, SHUFFLE.y + 4],
      [HERO_CLICKS[1] + 70, 1340, 900],
    ],
    f,
  );
  const flavLocal = f - (S1 - SW);
  const flavTrail = trailAt(flavMeta as Meta, flavLocal * 2 * FLAV_RATE);

  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <div
        style={{
          position: 'absolute',
          left: 960 - 900,
          top: 540 - 520,
          width: 1800,
          height: 1040,
          borderRadius: 9999,
          background: `radial-gradient(closest-side, ${glow}, rgba(247,243,236,0))`,
          opacity: 0.9 * pull,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: WIN_LEFT,
          top: WIN_TOP,
          transformOrigin: `${CONTENT_CX - WIN_LEFT}px ${CONTENT_CY - WIN_TOP}px`,
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
        }}
      >
        <BrowserWindow width={WIN_W}>
          {f < S1 + 2 ? (
            <div style={layer(-sw1)}>
              <Img src={staticFile('footage/hero-poster.jpg')} style={{ position: 'absolute', width: '100%', height: '100%' }} />
              <Sequence from={HERO_DELAY} layout="none">
                <OffthreadVideo
                  src={staticFile('footage/hero.mp4')}
                  playbackRate={HERO_RATE}
                  muted
                  style={{ position: 'absolute', width: '100%', height: '100%' }}
                />
              </Sequence>
              {f < S1 - SW + 6 ? (
                <div style={{ position: 'absolute', inset: 0, transform: `scale(${WS})`, transformOrigin: '0 0' }}>
                  {f > 8 ? (
                    <Cursor x={heroCursor.x} y={heroCursor.y} press={pressAt(HERO_CLICKS, f, 16)} scale={1.25} />
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
          {f >= S1 - SW - 1 && f < S2 + 2 ? (
            <Sequence from={S1 - SW} layout="none">
              <div style={layer(1 - sw1 - sw2)}>
                <OffthreadVideo
                  src={staticFile('footage/flav.mp4')}
                  playbackRate={FLAV_RATE}
                  muted
                  style={{ width: '100%', height: '100%' }}
                />
                {flavTrail && flavLocal > 18 && f < S2 - SW ? (
                  <div style={{ position: 'absolute', inset: 0, transform: `scale(${WS})`, transformOrigin: '0 0' }}>
                    <Cursor x={flavTrail.x} y={flavTrail.y} scale={1.25} />
                  </div>
                ) : null}
              </div>
            </Sequence>
          ) : null}
          {f >= S2 - SW - 1 ? (
            <Sequence from={S2 - SW - RAIL_SKIP} layout="none">
              <div style={layer(1 - sw2)}>
                <OffthreadVideo
                  src={staticFile('footage/rail.mp4')}
                  playbackRate={RAIL_RATE}
                  muted
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </Sequence>
          ) : null}
        </BrowserWindow>
      </div>

      <Sequence from={24} durationInFrames={S1 - 24}>
        <Caption kicker="Shuffle" fr="Un look complet. En un clic." ar="إطلالة كاملة بنقرة واحدة" dur={S1 - 24} />
      </Sequence>
      <Sequence from={S1} durationInFrames={S2 - S1}>
        <Caption kicker="Pick a flavour" fr="Choisissez votre parfum." ar="اختاروا نكهتكم" dur={S2 - S1} delay={4} />
      </Sequence>
      <Sequence from={S2} durationInFrames={END - S2}>
        <Caption kicker="Fresh off the rail" fr="Du nouveau, chaque semaine." ar="جديد كل أسبوع" dur={END - S2} delay={4} />
      </Sequence>
    </AbsoluteFill>
  );
};
