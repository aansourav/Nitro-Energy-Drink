import Link from "next/link";
import { cn } from "../../lib/cn";

const VARIANTS = {
  lime: "w-38.25 bg-nitro text-black",
  white: "w-38.25 bg-white text-black",
  outline: "w-39.75 border border-white bg-transparent text-white",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

type ButtonProps = {
  variant: ButtonVariant;
  label: string;
  className?: string;
  href?: string;
};

export function Button({ variant, label, className, href }: ButtonProps) {
  const classes = cn(
    "flex h-11 cursor-pointer items-center justify-center font-outfit text-base leading-normal font-medium whitespace-nowrap",
    VARIANTS[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {label}
    </button>
  );
}
