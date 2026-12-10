import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * One button system for links and buttons: square corners (the whole design has no radius), every
 * size ≥44px tall.
 *
 * Signature hover: each button sits on a block of the brand's Google-style colours (red, yellow,
 * green). On hover the face lifts up-left and the colour block shows at the bottom-right edge;
 * pressing pushes it back down. The primary button always shows a thin colour edge, so the main action
 * stands out at rest. Transform-only (60fps), and the lift is off for reduced motion.
 *
 * Structure: shell (link/button, focus ring, group) > colour block + face (colours, padding, label).
 */
const shell =
  "group/btn relative isolate inline-flex align-middle select-none focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50";

const block =
  "pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-g-red)_0_34%,var(--color-g-yellow)_34%_67%,var(--color-g-green)_67%)] transition-[translate] duration-300 ease-out-expo motion-reduce:hidden";

/** Where the colour block sits: always peeking (primary) or only on hover (the rest). */
const blockVariants = cva(block, {
  variants: {
    variant: {
      primary: "translate-x-[3px] translate-y-[3px]",
      secondary: "group-hover/btn:translate-x-[3px] group-hover/btn:translate-y-[3px]",
      outline: "group-hover/btn:translate-x-[3px] group-hover/btn:translate-y-[3px]",
      ghost: "hidden",
      link: "hidden",
    },
  },
  defaultVariants: { variant: "primary" },
});

/** Face lift on hover, press on click (block-backed variants only). */
const lift =
  "group-hover/btn:-translate-x-[3px] group-hover/btn:-translate-y-[3px] group-active/btn:translate-x-[2px] group-active/btn:translate-y-[2px] group-active/btn:duration-100 motion-reduce:translate-0!";

/** The visible face of the button. */
export const buttonVariants = cva(
  "relative flex w-full items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[translate,background-color,color,border-color] duration-300 ease-out-expo max-bp576:whitespace-normal [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: [lift, "bg-primary text-on-primary group-hover/btn:bg-primary-hover"],
        secondary: [lift, "bg-ink text-canvas"],
        outline: [lift, "border-[1.5px] border-ink bg-canvas text-ink"],
        ghost: "text-ink group-hover/btn:bg-surface-2",
        link: "text-link underline-offset-4 group-hover/btn:underline",
      },
      size: {
        sm: "min-h-11 px-5 text-small",
        md: "min-h-12 px-7 text-body leading-tight",
        lg: "min-h-14 px-9 text-lead leading-tight",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonVariants> & {
  /** Trailing arrow that nudges in its direction on hover. */
  arrow?: "right" | "down";
};
type LinkButtonProps = Variants & ComponentProps<typeof Link>;
type NativeButtonProps = Variants & ComponentProps<"button"> & { href?: never };

function Inner({ variant, size, arrow, children }: Variants & { children: ReactNode }) {
  return (
    <>
      <span aria-hidden className={blockVariants({ variant })} />
      <span className={buttonVariants({ variant, size })}>
        {children}
        {arrow === "right" && (
          <ArrowRight
            aria-hidden
            className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1"
          />
        )}
        {arrow === "down" && (
          <ArrowDown
            aria-hidden
            className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-y-0.5"
          />
        )}
      </span>
    </>
  );
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, arrow, className, children, ...rest } = props as LinkButtonProps;
    return (
      <Link className={cn(shell, className)} {...rest}>
        <Inner variant={variant} size={size} arrow={arrow}>
          {children}
        </Inner>
      </Link>
    );
  }
  const {
    variant,
    size,
    arrow,
    className,
    children,
    type = "button",
    ...rest
  } = props as NativeButtonProps;
  return (
    <button type={type} className={cn(shell, className)} {...rest}>
      <Inner variant={variant} size={size} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}
