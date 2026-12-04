import type { Place } from '../config/screens';
import type { Variant } from '../config/stage';
import type { Box, Point } from '../lib/geometry';

type Caption = {
  name: Box;
  note: Point;
  price: Point;
};

export type Product = {
  id: 'eng' | 'red' | 'green' | 'sky' | 'blue';
  name: string;
  price: string;
  caption: Caption;
  can?: { x: number; y: number; w: number; tint: string };
  pedestal: Box;
  place: Record<Variant, Place>;
  captionPlace: Record<Variant, Place>;
};

const ORIGIN: Place = { x: 0, y: 0, scale: 1 };

const onto = (cx: number, cy: number, tx: number, ty: number, scale: number): Place => ({
  x: tx - cx * scale,
  y: ty - cy * scale,
  scale,
});

const captionAt = (
  { name }: Caption,
  tx: number,
  ty: number,
  scale: number,
): Record<Variant, Place> => ({
  desktop: ORIGIN,
  mobile: onto(name.x + name.w / 2, name.y, tx, ty, scale),
});

const CAPTIONS: Record<Product['id'], Caption> = {
  eng: {
    name: { x: 140, y: 892, w: 135, h: 18 },
    note: { x: 157, y: 922 },
    price: { x: 167, y: 952 },
  },
  red: {
    name: { x: 514, y: 892, w: 135, h: 18 },
    note: { x: 530, y: 922 },
    price: { x: 541, y: 952 },
  },
  green: {
    name: { x: 881, y: 927, w: 168, h: 18 },
    note: { x: 914, y: 957 },
    price: { x: 923, y: 987 },
  },
  sky: {
    name: { x: 1320, y: 892, w: 138, h: 18 },
    note: { x: 1337, y: 922 },
    price: { x: 1348, y: 952 },
  },
  blue: {
    name: { x: 1644, y: 892, w: 150, h: 18 },
    note: { x: 1668, y: 922 },
    price: { x: 1678, y: 952 },
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'eng',
    name: 'Nitro ENG',
    price: '10.58 $',
    caption: CAPTIONS.eng,
    can: { x: 120.276, y: 392, w: 167.655, tint: 'rgb(255 128 0)' },
    pedestal: { x: 125, y: 818.623, w: 169, h: 25.509 },
    place: { desktop: ORIGIN, mobile: onto(204.1, 834, 58, 728, 0.41) },
    captionPlace: captionAt(CAPTIONS.eng, 58, 750, 0.54),
  },
  {
    id: 'red',
    name: 'Nitro Red',
    price: '11.00 $',
    caption: CAPTIONS.red,
    can: { x: 467.104, y: 312, w: 198, tint: 'rgb(255 0 0)' },
    pedestal: { x: 462, y: 815, w: 217, h: 32.755 },
    place: { desktop: ORIGIN, mobile: onto(566.1, 834, 149, 728, 0.35) },
    captionPlace: captionAt(CAPTIONS.red, 149, 750, 0.54),
  },
  {
    id: 'green',
    name: 'Nitro Green',
    price: '12.00 $',
    caption: CAPTIONS.green,
    pedestal: { x: 828, y: 852, w: 265, h: 40 },
    place: { desktop: ORIGIN, mobile: onto(960, 541.27, 195, 277, 0.44) },
    captionPlace: captionAt(CAPTIONS.green, 195, 450, 0.72),
  },
  {
    id: 'sky',
    name: 'Nitro Sky',
    price: '11.00 $',
    caption: CAPTIONS.sky,
    can: { x: 1288, y: 312, w: 198, tint: 'rgb(0 178.5 255)' },
    pedestal: { x: 1282, y: 815, w: 217, h: 32.755 },
    place: { desktop: ORIGIN, mobile: onto(1387, 834, 241, 728, 0.35) },
    captionPlace: captionAt(CAPTIONS.sky, 241, 750, 0.54),
  },
  {
    id: 'blue',
    name: 'Nitro Blue',
    price: '10.58 $',
    caption: CAPTIONS.blue,
    can: { x: 1634, y: 392, w: 167.655, tint: 'rgb(0 4.25 255)' },
    pedestal: { x: 1633, y: 818.623, w: 169, h: 25.509 },
    place: { desktop: ORIGIN, mobile: onto(1717.8, 834, 332, 728, 0.41) },
    captionPlace: captionAt(CAPTIONS.blue, 332, 750, 0.54),
  },
];

export const PEDESTAL_GLOW: Box = { x: 798.1, y: 826.1, w: 324.8, h: 99.8 };
