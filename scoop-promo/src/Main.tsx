import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from 'remotion';
import { C } from './theme';
import { MUSIC_TRIM, SHOTS, ShotKey, TOTAL } from './timeline';
import { LAG, OUTPUT_OFFSET, SFX } from './sfx';
import { Brand, Credit } from './shots/Open';
import { SiteWindow } from './shots/Site';
import { Flash } from './shots/Flash';
import { Counter, Mobile, Till } from './shots/Story';
import { Outro, Sign } from './shots/End';

const Shot: React.FC<{ k: ShotKey; children: React.ReactNode; to?: number }> = ({ k, children, to }) => (
  <Sequence from={SHOTS[k].from} durationInFrames={(to ?? SHOTS[k].to) - SHOTS[k].from} name={k}>
    {children}
  </Sequence>
);

export type MainProps = { bgm: boolean };

export const Main: React.FC<MainProps> = ({ bgm }) => {
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Shot k="credit">
        <Credit />
      </Shot>
      <Shot k="brand">
        <Brand />
      </Shot>
      <Sequence from={SHOTS.hero.from} durationInFrames={SHOTS.rail.to - SHOTS.hero.from} name="site (hero/flav/rail)">
        <SiteWindow />
      </Sequence>
      <Shot k="flash">
        <Flash />
      </Shot>
      <Shot k="counter">
        <Counter />
      </Shot>
      <Shot k="till">
        <Till />
      </Shot>
      <Shot k="mobile">
        <Mobile />
      </Shot>
      <Shot k="outro">
        <Outro />
      </Shot>
      <Shot k="sign">
        <Sign />
      </Shot>

      {bgm ? (
        <Audio
          src={staticFile('audio/cat-walk.mp3')}
          trimBefore={MUSIC_TRIM}
          volume={(f) =>
            0.5 *
            interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' }) *
            interpolate(f, [TOTAL - 50, TOTAL - 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          }
        />
      ) : null}
      {SFX.map((s, i) => {
        const lag = (LAG[s.src] ?? 0) + OUTPUT_OFFSET;
        const start = s.at - lag;
        const from = Math.max(0, start);
        const trim = from - start; // sound would start before frame 0: trim its head
        return (
          <Sequence key={i} from={from} durationInFrames={lag - trim + (s.tail ?? 30)} name={`sfx ${s.note}`}>
            <Audio src={staticFile(`audio/${s.src}.mp3`)} volume={s.volume} trimBefore={trim || undefined} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
