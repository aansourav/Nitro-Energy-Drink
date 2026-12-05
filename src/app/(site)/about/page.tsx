import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Nitro has been brewing zero-sugar energy since 2002.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl text-center">
      <h1 className="font-display text-7xl leading-none tracking-[-0.03em] text-nitro md:text-8xl">
        Since 2002
      </h1>
      <div className="mx-auto mt-10 max-w-xl space-y-5 font-outfit text-base leading-relaxed">
        <p>
          Nitro started as a small batch for late training sessions and stayed
          that way: zero sugar, high intensity, one can at a time.
        </p>
        <p>
          The lineup is five flavours. The can in the middle of the home
          experience is the original green. The rest sit beside it on the lineup
          screen.
        </p>
        <p>This page is a demo of the About destination.</p>
      </div>
    </article>
  );
}
