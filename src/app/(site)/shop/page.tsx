import { PRODUCTS } from "@/experience/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description: "Five Nitro flavours, priced by the can.",
};

export default function ShopPage() {
  return (
    <article className="mx-auto max-w-3xl text-center">
      <h1 className="font-display text-7xl leading-none tracking-[-0.03em] text-nitro md:text-8xl">
        Shop
      </h1>
      <p className="mx-auto mt-6 max-w-md font-outfit text-base leading-normal text-white">
        Five cans. Pick a flavour and the price is the can.
      </p>
      <ul className="mt-12 divide-y divide-white/20 border-y border-white/20">
        {PRODUCTS.map((product) => (
          <li
            key={product.id}
            className="flex items-center justify-between gap-6 py-5"
          >
            <span className="flex items-center gap-4">
              <span
                className="size-4 shrink-0 bg-nitro"
                style={
                  product.can
                    ? { backgroundColor: product.can.tint }
                    : undefined
                }
                aria-hidden
              />
              <span className="font-outfit text-lg">{product.name}</span>
            </span>
            <span className="font-outfit text-base tabular-nums">
              {product.price}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-8 font-outfit text-sm text-white/70">
        Demo catalogue. Checkout is not wired up.
      </p>
    </article>
  );
}
