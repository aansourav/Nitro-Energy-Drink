import photoUrl from "@/experience/assets/images/footballer.jpg";
import { PRODUCTS } from "@/experience/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look at the Nitro can lineup and the 2002 campaign still.",
};

export default function GalleryPage() {
  return (
    <article className="mx-auto max-w-4xl text-center">
      <h1 className="font-display text-7xl leading-none tracking-[-0.03em] text-nitro md:text-8xl">
        Gallery
      </h1>
      <figure className="mt-10">
        <img
          src={photoUrl.src}
          alt="Footballer striking a ball"
          className="h-auto w-full"
        />
        <figcaption className="mt-3 font-outfit text-sm text-white/70">
          Campaign still from the heritage screen.
        </figcaption>
      </figure>
      <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            <div
              className="aspect-3/4 bg-nitro"
              style={
                product.can ? { backgroundColor: product.can.tint } : undefined
              }
            />
            <p className="mt-3 font-outfit text-sm">{product.name}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
