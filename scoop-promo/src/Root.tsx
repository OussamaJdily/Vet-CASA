import React from 'react';
import { Composition } from 'remotion';
import { Film } from './ad/Film';
import { FPS, TOTAL } from './ad/timeline';

export const Root: React.FC = () => (
  <Composition id="ScoopAd" component={Film} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ bgm: true }} />
);
