import type { CSSProperties } from 'react';
import type { Place } from '../config/screens';

export type Point = {
  x: number;
  y: number;
};

export type Box = Point & {
  w: number;
  h: number;
};

export const pointStyle = ({ x, y }: Point): CSSProperties => ({ left: x, top: y });

export const boxStyle = ({ x, y, w, h }: Box): CSSProperties => ({
  left: x,
  top: y,
  width: w,
  height: h,
});

export const placeStyle = ({ x, y, scale }: Place): CSSProperties => ({
  transform: `translate(${x}px, ${y}px) scale(${scale})`,
});
