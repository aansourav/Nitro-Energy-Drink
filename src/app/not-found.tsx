import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page is not part of Nitro.",
};

export default function NotFound() {
  return (
    <main className="grid h-full place-items-center px-6 text-center">
      <div>
        <p className="font-outfit text-sm tracking-[0.2em] text-nitro uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-[-0.03em] text-white">
          Page not found
        </h1>
        <p className="mt-4 font-outfit text-white/70">
          This page is not part of Nitro.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center bg-nitro px-6 font-outfit font-medium text-black"
        >
          Back to Nitro
        </Link>
      </div>
    </main>
  );
}
