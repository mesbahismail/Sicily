import * as React from "react"
import Link from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Sicily's square, double-ruled call-to-action. Tones:
 * - copper: the copper gradient (Book a table, Make a reservation)
 * - ink:    charcoal in light mode, white in dark mode (Check the menu)
 * - light:  white with dark text, for use on photos and the dark footer
 */
export const sicilyButtonVariants = cva(
  [
    "group/sb relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 overflow-hidden",
    "font-label text-[0.68rem] font-medium tracking-[0.22em] whitespace-nowrap uppercase",
    "transition-[color,background-color,box-shadow,translate] duration-300 ease-(--ease-sicily)",
    "outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-60",
    // inner rule
    "after:pointer-events-none after:absolute after:inset-[3px] after:border after:transition-[inset] after:duration-300 hover:after:inset-[5px]",
    // shine sweep
    "before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:z-[-1] before:w-1/3 before:-skew-x-12 before:bg-white/25 before:opacity-0 before:transition-[left,opacity] before:duration-700 hover:before:left-[120%] hover:before:opacity-100",
  ],
  {
    variants: {
      tone: {
        copper:
          "bg-copper text-white shadow-[0_10px_30px_-12px_var(--copper-from)] after:border-white/45 hover:shadow-[0_14px_36px_-10px_var(--copper-from)]",
        ink: "bg-foreground text-background after:border-background/35 hover:bg-foreground/90",
        light:
          "bg-white text-[#2b2b2d] after:border-[#2b2b2d]/30 hover:bg-white/90",
      },
      size: {
        sm: "h-10 px-5",
        default: "h-12 px-7",
        lg: "h-14 px-9",
      },
    },
    defaultVariants: { tone: "copper", size: "default" },
  }
)

type Shared = VariantProps<typeof sicilyButtonVariants> & {
  className?: string
  children: React.ReactNode
  /** Show the trailing arrow (default true). */
  arrow?: boolean
}

function Inner({ children, arrow = true }: Pick<Shared, "children" | "arrow">) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowRightIcon
          aria-hidden="true"
          className="relative size-3.5 transition-transform duration-300 ease-(--ease-sicily) group-hover/sb:translate-x-1"
          strokeWidth={1.75}
        />
      )}
    </>
  )
}

export function SicilyLink({
  href,
  tone,
  size,
  className,
  children,
  arrow,
  ...props
}: Shared & Omit<React.ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link
      href={href}
      className={cn(sicilyButtonVariants({ tone, size }), className)}
      {...props}
    >
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  )
}

export function SicilyButton({
  tone,
  size,
  className,
  children,
  arrow,
  type = "button",
  ...props
}: Shared & Omit<React.ComponentProps<"button">, "className" | "children">) {
  return (
    <button
      type={type}
      className={cn(sicilyButtonVariants({ tone, size }), className)}
      {...props}
    >
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
