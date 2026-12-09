import React from 'react';
import {Composition} from 'remotion';
import {Promo3, TOTAL3} from './Promo3';
export const Root: React.FC = () => (
  <Composition id="KreavikMaster" component={Promo3} durationInFrames={TOTAL3} fps={30} width={1080} height={1920} defaultProps={{bgm: true}} />
);
