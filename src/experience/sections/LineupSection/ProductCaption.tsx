import type { Place } from "../../config/screens";
import type { Product } from "../../data/products";
import { placeStyle, pointStyle } from "../../lib/geometry";

type ProductCaptionProps = {
  product: Product;
  place: Place;
};

export function ProductCaption({ product, place }: ProductCaptionProps) {
  const { name, note, price } = product.caption;

  return (
    <li
      className="absolute top-0 left-0 origin-top-left"
      style={placeStyle(place)}
    >
      <h3
        className="absolute font-display text-[24px] leading-[1.5] whitespace-nowrap text-white"
        style={pointStyle(name)}
      >
        {product.name}
      </h3>
      <p
        className="absolute font-outfit text-[17px] leading-[1.5] font-normal whitespace-nowrap text-white opacity-[0.58]"
        style={pointStyle(note)}
      >
        High intensity
      </p>
      <p
        className="absolute font-outfit text-[24px] leading-[1.5] font-extrabold whitespace-nowrap text-white"
        style={pointStyle(price)}
      >
        {product.price}
      </p>
    </li>
  );
}
