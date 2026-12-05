"use client";

import type { ReactNode } from "react";
import type { Variant } from "../../config/stage";
import { useStageSnapshot } from "../../hooks/useStage";
import { Navbar } from "../Navbar/Navbar";

type SiteFrameProps = {
  children: ReactNode;
};

const HEADER_ARTBOARD_HEIGHT: Record<Variant, number> = {
  desktop: 104,
  mobile: 128,
};

export function SiteFrame({ children }: SiteFrameProps) {
  const stage = useStageSnapshot();
  const height = Math.round(
    HEADER_ARTBOARD_HEIGHT[stage.variant] * stage.scale,
  );

  return (
    <div className="fixed inset-0 overflow-y-auto bg-black text-white">
      <div
        className="sticky top-0 z-10 overflow-hidden bg-black"
        style={{ height }}
      >
        <div
          className="group absolute top-0 left-0 origin-top-left"
          data-variant={stage.variant}
          style={{
            width: stage.w,
            height: stage.h,
            transform: `translate(${stage.x}px, 0px) scale(${stage.scale})`,
          }}
        >
          <Navbar />
        </div>
      </div>
      <main className="px-5 pt-10 pb-24 md:px-12">{children}</main>
    </div>
  );
}
