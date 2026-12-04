import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { TRANSITION } from "../config/motion";
import {
  CAN_POSES,
  LAYERS,
  LAYER_IDS,
  SCREEN_COUNT,
  advanceScreen,
  forwardScreen,
  retreatScreen,
  type CanPose,
  type LayerId,
  type ScreenIndex,
} from "../config/screens";
import type { Variant } from "../config/stage";

gsap.registerPlugin(CustomEase);
const ease = CustomEase.create("figmaEaseInOut", TRANSITION.curve);

const ADVANCE_KEYS = ["Enter", " ", "ArrowRight"];
const SCROLL_FORWARD_KEYS = ["ArrowDown"];
const RETREAT_KEYS = ["ArrowLeft", "ArrowUp"];
const WHEEL_THRESHOLD = 50;
const WHEEL_LOCK_MS =
  Math.max(TRANSITION.duration, TRANSITION.loopDuration) * 1000 + 400;
const SWIPE_THRESHOLD = 48;

const queryLayers = (root: HTMLElement, id: LayerId) => [
  ...root.querySelectorAll<HTMLElement>(`[data-layer="${id}"]`),
];

const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export type CanPainter = {
  draw(pose: CanPose): void;
};

export function useScreenTransitions(
  variant: Variant,
  root: RefObject<HTMLElement | null>,
  can: RefObject<CanPainter | null>,
) {
  const [screen, setScreen] = useState<ScreenIndex>(0);
  const current = useRef<ScreenIndex>(0);
  const pose = useRef<CanPose>({ ...CAN_POSES[variant][0] });
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const advanceRef = useRef<() => boolean>(() => false);
  const forwardRef = useRef<() => boolean>(() => false);
  const retreatRef = useRef<() => boolean>(() => false);
  const swallowClick = useRef(false);

  useLayoutEffect(() => {
    const stageRoot = root.current;
    if (!stageRoot) return;

    timeline.current?.kill();
    timeline.current = null;
    const index = current.current;
    for (const id of LAYER_IDS) {
      gsap.set(queryLayers(stageRoot, id), {
        ...LAYERS[variant][id][index],
        opacity: 1,
        zIndex: "auto",
        transformOrigin: "0 0",
      });
    }
    Object.assign(pose.current, CAN_POSES[variant][index]);
    can.current?.draw(pose.current);

    const drawCan = () => can.current?.draw(pose.current);
    const goTo = (next: ScreenIndex) => {
      const liveRoot = root.current;
      if (!liveRoot || timeline.current?.isActive() || next === current.current)
        return false;

      const from = current.current;
      const isLoop = from === SCREEN_COUNT - 1 && next === 0;
      current.current = next;
      setScreen(next);

      const duration = isLoop ? TRANSITION.loopDuration : TRANSITION.duration;
      const tl = gsap.timeline({
        defaults: { duration, ease },
        onUpdate: drawCan,
      });
      timeline.current = tl;

      if (isLoop) {
        const photo = queryLayers(liveRoot, "photo");
        const lineup = queryLayers(liveRoot, "lineup");
        tl.set(photo, { zIndex: 1 }, 0)
          .set(lineup, { zIndex: 2 }, 0)
          .set([...photo, ...lineup], { zIndex: "auto" }, duration);
      }

      for (const id of LAYER_IDS) {
        const target = { ...LAYERS[variant][id][next] };
        const nodes = queryLayers(liveRoot, id);
        if (isLoop && id === "lineup") {
          tl.to(nodes, { opacity: 0 }, 0).set(
            nodes,
            { ...target, opacity: 1 },
            duration,
          );
        } else if (isLoop && id === "cta") {
          tl.fromTo(
            nodes,
            { ...target, opacity: 0 },
            { opacity: 1, immediateRender: true },
            0,
          );
        } else {
          tl.to(nodes, target, 0);
        }
      }
      tl.to(pose.current, { ...CAN_POSES[variant][next] }, 0);

      if (prefersReducedMotion()) tl.progress(1);
      return true;
    };

    advanceRef.current = () => goTo(advanceScreen(current.current));
    forwardRef.current = () => {
      const next = forwardScreen(current.current);
      if (next === null) return false;
      return goTo(next);
    };
    retreatRef.current = () => {
      const next = retreatScreen(current.current);
      if (next === null) return false;
      return goTo(next);
    };

    return () => {
      timeline.current?.kill();
      timeline.current = null;
    };
  }, [variant, root, can]);

  const advance = () => {
    if (swallowClick.current) {
      swallowClick.current = false;
      return;
    }
    advanceRef.current();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      if (e.repeat) return;
      if (ADVANCE_KEYS.includes(e.key)) {
        e.preventDefault();
        advanceRef.current();
        return;
      }
      if (SCROLL_FORWARD_KEYS.includes(e.key)) {
        e.preventDefault();
        forwardRef.current();
        return;
      }
      if (RETREAT_KEYS.includes(e.key)) {
        e.preventDefault();
        retreatRef.current();
      }
    };

    let lockedUntil = 0;
    let pending = 0;
    const move = (direction: 1 | -1) => {
      const now = performance.now();
      if (now < lockedUntil) return;
      const moved = direction > 0 ? forwardRef.current() : retreatRef.current();
      if (!moved) return;
      pending = 0;
      lockedUntil = now + WHEEL_LOCK_MS;
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (performance.now() < lockedUntil) {
        pending = 0;
        return;
      }
      const dominant =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;
      const pixels =
        event.deltaMode === 1
          ? dominant * 16
          : event.deltaMode === 2
            ? dominant * window.innerHeight
            : dominant;
      pending += pixels;
      if (Math.abs(pending) < WHEEL_THRESHOLD) return;
      move(pending > 0 ? 1 : -1);
    };

    let swipeStartY = 0;
    let swipeStartX = 0;
    let trackingSwipe = false;
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (event.touches.length !== 1 || !touch) return;
      swipeStartY = touch.clientY;
      swipeStartX = touch.clientX;
      trackingSwipe = true;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!trackingSwipe) return;
      const touch = event.touches[0];
      if (!touch) return;
      const dy = touch.clientY - swipeStartY;
      const dx = touch.clientX - swipeStartX;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8)
        event.preventDefault();
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (!trackingSwipe) return;
      trackingSwipe = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dy = swipeStartY - touch.clientY;
      if (Math.abs(dy) < SWIPE_THRESHOLD) return;
      swallowClick.current = true;
      move(dy > 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return { screen, advance };
}
