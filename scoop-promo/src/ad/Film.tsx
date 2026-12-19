import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from 'remotion';
import { C } from '../theme';
import { clamp } from '../components/ui';
import { bf, MUSIC, SEC, SecKey, TOTAL } from './timeline';
import { LAG, OUTPUT_OFFSET, SFX } from './sfx';
import { Grain, StripeWipe } from './fx';
import { Hook } from './Hook';
import { Counter, Flav, Site } from './Site';
import { Brand, Looks } from './Brand';
import { Mobile } from './Mobile';
import { Outro, Sign, Verbs } from './End';

const Sec: React.FC<{ k: SecKey; children: React.ReactNode }> = ({ k, children }) => (
  <Sequence from={SEC[k].from} durationInFrames={SEC[k].to - SEC[k].from} name={k}>
    {children}
  </Sequence>
);

export type FilmProps = { bgm: boolean };

export const Film: React.FC<FilmProps> = ({ bgm }) => {
  const splice = bf(MUSIC.splice);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Sec k="hook"><Hook /></Sec>
      <Sec k="site"><Site /></Sec>
      <Sec k="brand"><Brand /></Sec>
      <Sec k="looks"><Looks /></Sec>
      <Sec k="flav"><Flav /></Sec>
      <Sec k="counter"><Counter /></Sec>
      <Sec k="mobile"><Mobile /></Sec>
      <Sec k="words"><Verbs /></Sec>
      <Sec k="outro"><Outro /></Sec>
      <Sec k="sign"><Sign /></Sec>
      <StripeWipe c={bf(16)} />
      <StripeWipe c={bf(52)} />
      <Grain />

      {bgm ? (
        <>
          <Sequence from={0} durationInFrames={splice + 2} name="music A (orig beats 48–96)">
            <Audio src={staticFile('audio/cat-walk.mp3')} trimBefore={MUSIC.a} volume={(f) => 0.5 * interpolate(f, [0, 3, splice - 2, splice + 2], [0.6, 1, 1, 0], clamp)} />
          </Sequence>
          <Sequence from={splice - 2} durationInFrames={TOTAL - splice + 2} name="music B (orig beats 224–241)">
            <Audio
              src={staticFile('audio/cat-walk.mp3')}
              trimBefore={MUSIC.b - 2}
              volume={(f) => 0.5 * interpolate(f, [0, 4, TOTAL - splice - 22, TOTAL - splice + 1], [0, 1, 1, 0], clamp)}
            />
          </Sequence>
        </>
      ) : null}
      {SFX.map((s, i) => {
        const lag = (LAG[s.src] ?? 0) + OUTPUT_OFFSET;
        const start = s.at - lag;
        const from = Math.max(0, start);
        const trim = from - start;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.min(TOTAL - from, lag - trim + (s.tail ?? 30))} name={`sfx ${s.note}`}>
            <Audio src={staticFile(`audio/${s.src}.mp3`)} volume={s.volume} trimBefore={trim || undefined} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
