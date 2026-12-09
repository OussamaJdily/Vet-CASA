import React from 'react';
import {Composition} from 'remotion';
import {Promo2, TOTAL2} from './Promo2';
export const Root: React.FC = () => (
  <Composition id="KreavikBarbor" component={Promo2} durationInFrames={TOTAL2} fps={30} width={1080} height={1920} defaultProps={{bgm: true}} />
);
