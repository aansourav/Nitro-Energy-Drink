export type Variant = 'desktop' | 'mobile';

export type Artboard = {
  w: number;
  h: number;
  contentH: number;
}

export const ARTBOARDS: Record<Variant, Artboard> = {
  desktop: { w: 1920, h: 1098, contentH: 1042 },
  mobile: { w: 390, h: 844, contentH: 844 },
};

export const MOBILE_MAX_ASPECT = 0.8;

export const MAX_CANVAS_WIDTH = 2880;
