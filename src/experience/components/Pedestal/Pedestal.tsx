import glowUrl from "../../assets/images/pedestal-glow.png";
import { cn } from "../../lib/cn";
import { boxStyle, type Box } from "../../lib/geometry";

type PedestalProps = {
  box: Box;
  glow?: Box;
};

export function Pedestal({ box, glow }: PedestalProps) {
  return (
    <>
      {glow && (
        <img
          className="absolute max-w-none"
          src={glowUrl.src}
          alt=""
          decoding="async"
          fetchPriority="low"
          style={boxStyle(glow)}
          draggable={false}
        />
      )}
      <span
        className={cn(
          "absolute max-w-none rounded-[50%]",
          glow ? "border-[3px] border-[#3b3b3b] bg-[#828282]" : "bg-[#212121]",
        )}
        style={boxStyle(box)}
      />
    </>
  );
}
