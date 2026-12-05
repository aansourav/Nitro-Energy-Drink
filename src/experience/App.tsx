"use client";

import { usePathname } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import { Background } from "./components/Background/Background";
import { Navbar } from "./components/Navbar/Navbar";
import { TravellingCan } from "./components/TravellingCan/TravellingCan";
import {
  useScreenTransitions,
  type CanPainter,
} from "./hooks/useScreenTransitions";
import { useSettledPixelRatio, useStage } from "./hooks/useStage";
import {
  HeritageHeading,
  HeritagePhoto,
} from "./sections/HeritageSection/HeritageSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import {
  LineupCaptions,
  LineupProducts,
} from "./sections/LineupSection/LineupSection";

function Experience() {
  const stage = useStage();
  const pixelRatio = useSettledPixelRatio(
    stage.scale * stage.dpr,
    stage.variant,
  );
  const root = useRef<HTMLElement>(null);
  const can = useRef<CanPainter>(null);
  const { screen, advance } = useScreenTransitions(stage.variant, root, can);

  const handleClick = (event: MouseEvent) => {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) return;
    advance();
  };

  const size = { width: stage.w, height: stage.h };
  const transform = `translate(${stage.x}px, ${stage.y}px) scale(${stage.scale})`;

  return (
    <main
      ref={root}
      className="group fixed inset-0 overflow-hidden touch-manipulation select-none"
      data-variant={stage.variant}
      data-screen={screen + 1}
      onClick={handleClick}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ ...size, transform }}
      >
        <Background w={stage.w} h={stage.h} />
        <div
          className="absolute inset-0 [clip-path:inset(0_-200vw)]"
          style={size}
        >
          <HeritagePhoto />
          <HeroSection active={screen === 0} />
          <LineupProducts variant={stage.variant} pixelRatio={pixelRatio} />
          <TravellingCan
            artboardWidth={stage.w}
            artboardHeight={stage.h}
            pixelRatio={pixelRatio}
            ref={can}
          />
          <Navbar />
          <HeritageHeading />
          <LineupCaptions variant={stage.variant} active={screen === 2} />
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <Experience />;
}
