"use client";

import { useEffect } from "react";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid h-full place-items-center px-6 text-center">
      <div>
        <h1 className="font-display text-5xl tracking-[-0.03em] text-white">
          Something went wrong
        </h1>
        <p className="mt-4 font-outfit text-white/70">
          Nitro hit a problem while rendering this page.
        </p>
        <button
          type="button"
          className="mt-8 inline-flex h-11 cursor-pointer items-center bg-nitro px-6 font-outfit font-medium text-black"
          onClick={retry}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
