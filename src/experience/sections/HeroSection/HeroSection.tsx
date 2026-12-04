import { Button } from "../../components/Button/Button";
import { SocialLinks } from "../../components/SocialLinks/SocialLinks";
import { cn, layerClass } from "../../lib/cn";
import { Wordmark } from "./Wordmark";

const COPY =
  "Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac.";

const mobileCtaButton = "group-data-[variant=mobile]:w-[155px]";

type HeroSectionProps = {
  active: boolean;
};

export function HeroSection({ active }: HeroSectionProps) {
  return (
    <section aria-label="Nitro energy drink" inert={!active}>
      <h1 className={layerClass} data-layer="wordmark">
        <Wordmark />
      </h1>

      <p
        className={cn(
          layerClass,
          "w-[464px] font-outfit text-[16px] leading-[1.5] font-normal text-white uppercase",
        )}
        data-layer="copy"
      >
        {COPY}
      </p>

      <div
        className={cn(
          layerClass,
          "flex gap-[33px] group-data-[variant=mobile]:gap-[12px]",
        )}
        data-layer="cta"
      >
        <Button variant="white" label="Buy Now" className={mobileCtaButton} />
        <Button
          variant="outline"
          label="More info"
          className={mobileCtaButton}
        />
      </div>

      <div className={layerClass} data-layer="social">
        <SocialLinks />
      </div>
    </section>
  );
}
