import {
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type Ref,
} from "react";
import type { CanPose } from "../../config/screens";
import { MAX_CANVAS_WIDTH } from "../../config/stage";
import type { CanPainter } from "../../hooks/useScreenTransitions";
import {
  CAN,
  drawCan,
  loadCanImages,
  type CanImages,
} from "../../lib/canRenderer";

type TravellingCanProps = {
  artboardWidth: number;
  artboardHeight: number;
  pixelRatio: number;
  ref: Ref<CanPainter>;
};

const assignPose = (target: CanPose, next: CanPose) => {
  target.cx = next.cx;
  target.cy = next.cy;
  target.scale = next.scale;
  target.rotation = next.rotation;
  target.label = next.label;
};

export function TravellingCan({
  artboardWidth,
  artboardHeight,
  pixelRatio,
  ref,
}: TravellingCanProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratch = useRef<HTMLCanvasElement | null>(null);
  const images = useRef<CanImages | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const pose = useRef<CanPose>({
    cx: 0,
    cy: 0,
    scale: 1,
    rotation: 0,
    label: 0,
  });
  const posed = useRef(false);

  const density = Math.min(pixelRatio, MAX_CANVAS_WIDTH / artboardWidth);
  const width = Math.max(1, Math.round(artboardWidth * density));
  const height = Math.max(1, Math.round(artboardHeight * density));

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !images.current || !posed.current) return;

    const cached = contextRef.current;
    const context =
      cached?.canvas === canvas ? cached : canvas.getContext("2d");
    if (!context) return;
    contextRef.current = context;

    const currentPose = pose.current;
    const k = canvas.width / artboardWidth;
    drawCan(context, images.current, {
      label: currentPose.label / currentPose.scale,
      shadow: "hero",
      scratch: (scratch.current ??= document.createElement("canvas")),
      place(ctx) {
        ctx.setTransform(k, 0, 0, k, 0, 0);
        ctx.translate(currentPose.cx, currentPose.cy);
        ctx.rotate((currentPose.rotation * Math.PI) / 180);
        ctx.scale(currentPose.scale, currentPose.scale);
        ctx.translate(-CAN.w / 2, -CAN.h / 2);
      },
    });
  }, [artboardWidth]);

  useImperativeHandle(
    ref,
    () => ({
      draw(next) {
        assignPose(pose.current, next);
        posed.current = true;
        paint();
      },
    }),
    [paint],
  );

  useLayoutEffect(() => {
    let alive = true;
    const redraw = () => {
      if (alive) paint();
    };

    if (images.current) {
      redraw();
      return () => {
        alive = false;
      };
    }

    loadCanImages()
      .then((loaded) => {
        if (!alive) return;
        images.current = loaded;
        redraw();
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, [paint, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute top-0 left-0 h-full w-full"
      width={width}
      height={height}
      aria-hidden="true"
    />
  );
}
