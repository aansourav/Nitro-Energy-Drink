import type { CSSProperties } from "react";
import { Button } from "../Button/Button";

type PositionStyle = CSSProperties & Record<`--${string}`, string>;

const position = (x: number, y: number): PositionStyle => ({
  "--x": `${x}px`,
  "--y": `${y}px`,
});

const NAV_LINKS = [
  { label: "Home", style: position(497, 48) },
  { label: "Shop", style: position(692, 48) },
  { label: "About", style: position(882, 48) },
  { label: "Gallery", style: position(1080, 48) },
  { label: "Contact", style: position(1286, 48) },
];

const LOGO_STYLE = position(89, 48);

export function Navbar() {
  return (
    <header>
      <a
        className="absolute top-(--y) left-(--x) font-display text-5.8125 leading-none tracking-[-0.03em] text-nitro group-data-[variant=mobile]:top-6.5 group-data-[variant=mobile]:left-5"
        href="#"
        style={LOGO_STYLE}
      >
        Nitro
      </a>
      <nav
        className="group-data-[variant=mobile]:absolute group-data-[variant=mobile]:top-17.5 group-data-[variant=mobile]:left-5 group-data-[variant=mobile]:flex group-data-[variant=mobile]:w-87.5 group-data-[variant=mobile]:justify-between"
        aria-label="Main"
      >
        {NAV_LINKS.map(({ label, style }) => (
          <a
            key={label}
            className="absolute top-(--y) left-(--x) font-outfit text-base leading-normal font-normal text-white group-data-[variant=mobile]:static"
            href="#"
            style={style}
          >
            {label}
          </a>
        ))}
      </nav>
      <Button
        variant="lime"
        label="Buy Now"
        className="absolute! top-8 left-420 group-data-[variant=mobile]:top-3.5 group-data-[variant=mobile]:left-67.5 group-data-[variant=mobile]:h-9.5 group-data-[variant=mobile]:w-25"
      />
    </header>
  );
}
