import { cn } from "../../lib/cn";

const VARIANTS = {
  lime: "w-[153px] bg-nitro text-black",
  white: "w-[153px] bg-white text-black",
  outline: "w-[159px] border border-white bg-transparent text-white",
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
        "flex h-[44px] cursor-pointer items-center justify-center font-outfit text-[16px] leading-[1.5] font-medium whitespace-nowrap",
        VARIANTS[variant],
        className,
      )}
    >
      {label}
    </button>
  );
}
