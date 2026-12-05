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
};

export function Button({ variant, label, className }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-11 cursor-pointer items-center justify-center font-outfit text-base leading-normal font-medium whitespace-nowrap",
        VARIANTS[variant],
        className,
      )}
    >
      {label}
    </button>
  );
}
