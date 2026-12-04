import type { Variant } from "./stage";

export type ScreenIndex = 0 | 1 | 2;

export const SCREEN_COUNT = 3;

export type Place = {
  x: number;
  y: number;
  scale: number;
};

export type CanPose = {
  cx: number;
  cy: number;
  scale: number;
  rotation: number;
  label: number;
};

export const LAYER_IDS = [
  "wordmark",
  "copy",
  "cta",
  "social",
  "photo",
  "heading",
  "lineup",
] as const;

export type LayerId = (typeof LAYER_IDS)[number];

const assertNever = (value: never): never => {
  throw new Error(`Unexpected screen: ${String(value)}`);
};

export const advanceScreen = (current: ScreenIndex): ScreenIndex => {
  switch (current) {
    case 0:
      return 1;
    case 1:
      return 2;
    case 2:
      return 0;
    default:
      return assertNever(current);
  }
};

export const forwardScreen = (current: ScreenIndex): ScreenIndex | null => {
  switch (current) {
    case 0:
      return 1;
    case 1:
      return 2;
    case 2:
      return null;
    default:
      return assertNever(current);
  }
};

export const retreatScreen = (current: ScreenIndex): ScreenIndex | null => {
  switch (current) {
    case 0:
      return null;
    case 1:
      return 0;
    case 2:
      return 1;
    default:
      return assertNever(current);
  }
};

type PerScreen<T> = [T, T, T];

export const CAN_POSES: Record<Variant, PerScreen<CanPose>> = {
  desktop: [
    { cx: 960.27, cy: 487.93, scale: 1.3241, rotation: 90, label: -93.67 },
    { cx: 960, cy: 571, scale: 2.19941, rotation: 90, label: -1666.79 },
    { cx: 960, cy: 541.27, scale: 1, rotation: 0, label: -419.69 },
  ],
  mobile: [
    { cx: 195, cy: 338, scale: 0.6, rotation: 14, label: -42.44 },
    { cx: 195, cy: 356, scale: 0.6, rotation: 90, label: -454.7 },
    { cx: 195, cy: 277, scale: 0.44, rotation: 0, label: -184.66 },
  ],
};

const at = (x: number, y: number, scale = 1): Place => ({ x, y, scale });

export const LAYERS: Record<Variant, Record<LayerId, PerScreen<Place>>> = {
  desktop: {
    wordmark: [at(108, 299), at(108, -771), at(108, -771)],
    copy: [at(88, 892), at(88, -178), at(88, -178)],
    cta: [at(787, 898), at(787, -417), at(787, -417)],
    social: [at(1569, 894), at(1569, -176), at(1569, -176)],
    photo: [at(64, 1425), at(64, 122), at(64, -1181)],
    heading: [at(1258, 1494), at(1258, 232), at(1268, -1026)],
    lineup: [at(0, 1071), at(0, 1071), at(0, 0)],
  },
  mobile: {
    wordmark: [at(20, 298, 0.199), at(20, -500, 0.199), at(20, -500, 0.199)],
    copy: [at(20, 604, 0.772), at(20, -240, 0.772), at(20, -240, 0.772)],
    cta: [at(34, 668), at(34, -300), at(34, -300)],
    social: [at(63, 752), at(63, -80), at(63, -80)],
    photo: [at(20, 1000, 0.3959), at(20, 112, 0.3959), at(20, -776, 0.3959)],
    heading: [at(39, 1300, 0.548), at(39, 432, 0.548), at(39, -436, 0.548)],
    lineup: [at(0, 844), at(0, 844), at(0, 0)],
  },
};
