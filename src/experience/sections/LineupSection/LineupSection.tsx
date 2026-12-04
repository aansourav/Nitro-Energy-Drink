import { FlavourCan } from "../../components/FlavourCan/FlavourCan";
import { Pedestal } from "../../components/Pedestal/Pedestal";
import type { Variant } from "../../config/stage";
import { PEDESTAL_GLOW, PRODUCTS } from "../../data/products";
import { layerClass } from "../../lib/cn";
import { placeStyle } from "../../lib/geometry";
import { ProductCaption } from "./ProductCaption";

type LineupProductsProps = {
  variant: Variant;
  pixelRatio: number;
};

export function LineupProducts({ variant, pixelRatio }: LineupProductsProps) {
  return (
    <div className={layerClass} data-layer="lineup" aria-hidden="true">
      {PRODUCTS.map(({ id, can, pedestal, place }) => {
        const groupPlace = place[variant];
        return (
          <div
            key={id}
            className="absolute top-0 left-0 origin-top-left"
            style={placeStyle(groupPlace)}
          >
            <Pedestal box={pedestal} glow={can ? undefined : PEDESTAL_GLOW} />
            {can && (
              <FlavourCan {...can} density={pixelRatio * groupPlace.scale} />
            )}
          </div>
        );
      })}
    </div>
  );
}

type LineupCaptionsProps = {
  variant: Variant;
  active: boolean;
};

export function LineupCaptions({ variant, active }: LineupCaptionsProps) {
  return (
    <section
      className={layerClass}
      data-layer="lineup"
      aria-label="Flavours"
      inert={!active}
    >
      <ul>
        {PRODUCTS.map((product) => (
          <ProductCaption
            key={product.id}
            product={product}
            place={product.captionPlace[variant]}
          />
        ))}
      </ul>
    </section>
  );
}
