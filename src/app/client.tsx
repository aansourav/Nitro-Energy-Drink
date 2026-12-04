"use client";

import dynamic from "next/dynamic";

type ShellProps = {
  error?: Error | null;
  retry?: () => void;
};

function ExperienceShell({ error, retry }: ShellProps) {
  if (error) {
    return (
      <main className="grid h-full place-items-center bg-black px-6 text-center text-white">
        <div>
          <h1 className="font-display text-5xl tracking-[-0.03em]">Nitro</h1>
          <p className="mt-4 font-outfit text-white/70">
            The experience did not load.
          </p>
          {retry ? (
            <button
              type="button"
              className="mt-8 inline-flex h-11 items-center bg-nitro px-6 font-outfit font-medium text-black"
              onClick={retry}
            >
              Try again
            </button>
          ) : null}
        </div>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 bg-black">
      <h1 className="sr-only">Nitro Energy Drink</h1>
      <p className="sr-only">
        Zero sugar, high intensity. Three scenes: the can, the heritage, and the
        flavour line-up.
      </p>
    </main>
  );
}

const App = dynamic(() => import("@/experience/App"), {
  ssr: false,
  loading: ExperienceShell,
});

export function ClientOnly() {
  return <App />;
}
