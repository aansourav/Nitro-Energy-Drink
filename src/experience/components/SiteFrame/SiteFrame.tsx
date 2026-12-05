"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { NAV_LINKS } from "../../config/nav";
import { cn } from "../../lib/cn";
import { Button } from "../Button/Button";

type SiteFrameProps = {
  children: ReactNode;
};

const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href;

export function SiteFrame({ children }: SiteFrameProps) {
  const pathname = usePathname();

  return (
    <div className="fixed inset-0 overflow-y-auto bg-black text-white">
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 bg-black px-5 py-5 md:px-12">
        <Link
          href="/"
          className="font-display text-4xl leading-none tracking-[-0.03em] text-nitro"
        >
          Nitro
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Main">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(pathname, href) ? "page" : undefined}
              className={cn(
                "font-outfit text-base",
                isCurrent(pathname, href) ? "text-nitro" : "text-white",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Button variant="lime" label="Buy Now" href="/shop" />
      </header>
      <main className="px-5 pt-10 pb-24 md:px-12">{children}</main>
    </div>
  );
}
