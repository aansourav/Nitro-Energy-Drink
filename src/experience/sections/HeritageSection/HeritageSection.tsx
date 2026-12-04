import photoUrl from "../../assets/images/footballer.jpg";
import { cn, layerClass } from "../../lib/cn";

export function HeritagePhoto() {
  return (
    <div
      className={cn(
        layerClass,
        "h-[920px] w-[884px] overflow-hidden rounded-[40px]",
      )}
      data-layer="photo"
    >
      <img
        className="absolute top-0 left-[-25.163px] h-[920px] w-[934.326px] max-w-none"
        src={photoUrl.src}
        alt="Footballer striking a ball"
        decoding="async"
        fetchPriority="low"
        draggable={false}
      />
    </div>
  );
}

export function HeritageHeading() {
  return (
    <h2
      className={cn(
        layerClass,
        "w-[594px] font-display text-[185px] leading-[172px] tracking-[-0.03em] wrap-anywhere text-nitro",
      )}
      data-layer="heading"
    >
      Since 2002 producing
    </h2>
  );
}
