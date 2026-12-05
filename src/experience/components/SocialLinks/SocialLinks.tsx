import { SOCIAL_LINKS } from "../../data/socialLinks";
import { icons } from "../../generated/glyphOutlines";
import { cn } from "../../lib/cn";

const SIZE = 42;
const RING_STROKE = 1.5;

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={cn("flex gap-8", className)}>
      {SOCIAL_LINKS.map(({ id, label, href }) => (
        <li key={id}>
          <a href={href} aria-label={label}>
            <svg
              width={SIZE}
              height={SIZE}
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              aria-hidden="true"
            >
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={(SIZE - RING_STROKE) / 2}
                className="fill-none stroke-nitro"
                strokeWidth={RING_STROKE}
              />
              {icons[id].map((glyph) => (
                <path
                  key={glyph.d}
                  d={glyph.d}
                  transform={`translate(${glyph.x} ${glyph.y})`}
                  className="fill-nitro"
                />
              ))}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
