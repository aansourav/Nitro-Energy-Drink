import { ARTBOARDS } from '../../config/stage';

const GRADIENT_MATRIX = 'matrix(-20.000122 1197 2093.114502 34.972889 -76.557129 -105.98645)';
const BLEED = 4000;

type BackgroundProps = {
  w: number;
  h: number;
};

export function Background({ w, h }: BackgroundProps) {
  const desktop = ARTBOARDS.desktop;
  const fit = `scale(${w / desktop.w} ${h / desktop.h})`;

  return (
    <svg className="absolute top-0 left-0 overflow-visible" width={w} height={h} aria-hidden="true">
      <defs>
        <radialGradient
          id="background-gradient"
          gradientUnits="userSpaceOnUse"
          cx="0.5"
          cy="0.5"
          r="0.5"
          gradientTransform={`${fit} ${GRADIENT_MATRIX}`}
        >
          <stop offset="0" stopColor="#272727" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
      </defs>
      <rect
        x={-BLEED}
        y={-BLEED}
        width={desktop.w + 2 * BLEED}
        height={desktop.h + 2 * BLEED}
        fill="url(#background-gradient)"
      />
    </svg>
  );
}
