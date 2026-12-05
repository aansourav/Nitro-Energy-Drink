import { useEffect, useState, useSyncExternalStore } from "react";
import { ARTBOARDS, MOBILE_MAX_ASPECT, type Variant } from "../config/stage";

export type Stage = {
  variant: Variant;
  w: number;
  h: number;
  scale: number;
  x: number;
  y: number;
  dpr: number;
};

function measure(): Stage | null {
  if (typeof window === "undefined") {
    const { w, h } = ARTBOARDS.desktop;
    return { variant: "desktop", w, h, scale: 1, x: 0, y: 0, dpr: 1 };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (vw < 1 || vh < 1) return null;

  const variant: Variant = vw / vh < MOBILE_MAX_ASPECT ? "mobile" : "desktop";
  const { w, h, contentH } = ARTBOARDS[variant];
  const scale = Math.min(vw / w, vh / contentH);
  const fitsWholeFrame = h * scale <= vh;
  return {
    variant,
    w,
    h,
    scale,
    x: Math.round((vw - w * scale) / 2),
    y: Math.round((vh - (fitsWholeFrame ? h : contentH) * scale) / 2),
    dpr: window.devicePixelRatio || 1,
  };
}

const stageChanged = (current: Stage, next: Stage) =>
  current.variant !== next.variant ||
  current.w !== next.w ||
  current.h !== next.h ||
  current.scale !== next.scale ||
  current.x !== next.x ||
  current.y !== next.y ||
  current.dpr !== next.dpr;

const initialStage = (): Stage =>
  measure() ?? {
    variant: "desktop",
    w: ARTBOARDS.desktop.w,
    h: ARTBOARDS.desktop.h,
    scale: 1,
    x: 0,
    y: 0,
    dpr: 1,
  };

export function useStage(): Stage {
  const [stage, setStage] = useState(initialStage);

  useEffect(() => {
    let frame = 0;
    let unwatchResolution = () => {};

    const apply = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measure();
        if (!next) return;
        setStage((current) => (stageChanged(current, next) ? next : current));
      });
    };

    const bindResolution = () => {
      unwatchResolution();
      const media = window.matchMedia(
        `(resolution: ${window.devicePixelRatio}dppx)`,
      );
      const onChange = () => {
        bindResolution();
        apply();
      };
      media.addEventListener("change", onChange);
      unwatchResolution = () => media.removeEventListener("change", onChange);
    };

    bindResolution();
    window.addEventListener("resize", apply);
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", apply);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", apply);
      viewport?.removeEventListener("resize", apply);
      unwatchResolution();
    };
  }, []);

  return stage;
}

const serverStage: Stage = {
  variant: "desktop",
  w: ARTBOARDS.desktop.w,
  h: ARTBOARDS.desktop.h,
  scale: 1,
  x: 0,
  y: 0,
  dpr: 1,
};

let stageSnapshot = serverStage;

function getStageSnapshot(): Stage {
  const next = measure();
  if (!next || !stageChanged(stageSnapshot, next)) return stageSnapshot;
  stageSnapshot = next;
  return stageSnapshot;
}

function subscribeStage(onChange: () => void) {
  let frame = 0;
  let unwatchResolution = () => {};

  const apply = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(onChange);
  };

  const bindResolution = () => {
    unwatchResolution();
    const media = window.matchMedia(
      `(resolution: ${window.devicePixelRatio}dppx)`,
    );
    const onResolution = () => {
      bindResolution();
      apply();
    };
    media.addEventListener("change", onResolution);
    unwatchResolution = () => media.removeEventListener("change", onResolution);
  };

  bindResolution();
  window.addEventListener("resize", apply);
  const viewport = window.visualViewport;
  viewport?.addEventListener("resize", apply);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", apply);
    viewport?.removeEventListener("resize", apply);
    unwatchResolution();
  };
}

function getServerStage(): Stage {
  return serverStage;
}

export function useStageSnapshot(): Stage {
  return useSyncExternalStore(subscribeStage, getStageSnapshot, getServerStage);
}

const PIXEL_RATIO_SETTLE_MS = 160;

type SettledPixelRatio = {
  pixelRatio: number;
  variant: Variant;
};

export function useSettledPixelRatio(pixelRatio: number, variant: Variant) {
  const [settled, setSettled] = useState<SettledPixelRatio>({
    pixelRatio,
    variant,
  });

  if (settled.variant !== variant) {
    setSettled({ pixelRatio, variant });
  }

  useEffect(() => {
    if (settled.variant !== variant || settled.pixelRatio === pixelRatio)
      return;

    const timeout = window.setTimeout(() => {
      setSettled({ pixelRatio, variant });
    }, PIXEL_RATIO_SETTLE_MS);
    return () => window.clearTimeout(timeout);
  }, [pixelRatio, variant, settled]);

  return settled.variant === variant ? settled.pixelRatio : pixelRatio;
}
