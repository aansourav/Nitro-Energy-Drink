import Link from "next/link";
import type { CSSProperties } from "react";
import { NAV_LINKS } from "../../config/nav";
import { Button } from "../Button/Button";

type PositionStyle = CSSProperties & Record<`--${string}`, string>;

const position = (x: number, y: number): PositionStyle => ({
  "--x": `${x}px`,
  "--y": `${y}px`,
});

const LOGO_STYLE = position(89, 48);

const linkClass =
  "absolute top-(--y) left-(--x) font-outfit text-base leading-normal font-normal text-white group-data-[variant=mobile]:static";

export function Navbar() {
  return (
    <header>
      <Link
        className="absolute top-(--y) left-(--x) font-display text-5.8125 leading-none tracking-[-0.03em] text-nitro group-data-[variant=mobile]:top-6.5 group-data-[variant=mobile]:left-5"
        href="/"
        style={LOGO_STYLE}
      >
        Nitro
      </Link>
      <nav
        className="group-data-[variant=mobile]:absolute group-data-[variant=mobile]:top-17.5 group-data-[variant=mobile]:left-5 group-data-[variant=mobile]:flex group-data-[variant=mobile]:w-87.5 group-data-[variant=mobile]:justify-between"
        aria-label="Main"
      >
        {NAV_LINKS.map(({ label, href, x }) => (
          <Link
            key={href}
            className={linkClass}
            href={href}
            style={position(x, 48)}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Button
        variant="lime"
        label="Buy Now"
        href="/shop"
        className="absolute! top-8 left-420 group-data-[variant=mobile]:top-3.5 group-data-[variant=mobile]:left-67.5 group-data-[variant=mobile]:h-9.5 group-data-[variant=mobile]:w-25"
      />
    </header>
  );
}
