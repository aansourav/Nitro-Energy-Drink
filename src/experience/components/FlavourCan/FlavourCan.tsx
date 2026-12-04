import { useLayoutEffect, useRef } from "react";
import { CAN, SHADOWS, drawCan, loadCanImages } from "../../lib/canRenderer";

const LABEL_OFFSET = -426.41;
const { side } = SHADOWS;
const BOUNDS = { y: side.y, w: side.x + side.w, h: side.h };

type FlavourCanProps = {
  x: number;
  y: number;
  w: number;
  tint: string;
  density: number;
};

export function FlavourCan({ x, y, w, tint, density }: FlavourCanProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scratch = useRef<HTMLCanvasElement | null>(null);
  const scale = w / CAN.w;
  const width = Math.max(1, Math.ceil(BOUNDS.w * scale * density));
  const height = Math.max(1, Math.ceil(BOUNDS.h * scale * density));

  useLayoutEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let alive = true;
    loadCanImages()
      .then((images) => {
        if (!alive) return;
        const k = scale * density;
        drawCan(context, images, {
          label: LABEL_OFFSET,
          shadow: "side",
          tint,
          scratch: (scratch.current ??= document.createElement("canvas")),
          place: (ctx) => ctx.setTransform(k, 0, 0, k, 0, -BOUNDS.y * k),
        });
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, [scale, density, tint, width, height]);

  return (
    <canvas
      ref={ref}
      className="absolute max-w-none"
      width={width}
      height={height}
      aria-hidden="true"
      style={{
        left: x,
        top: y + BOUNDS.y * scale,
        width: width / density,
        height: height / density,
      }}
    />
  );
}
