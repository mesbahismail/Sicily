import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The little zigzag rule Sicily puts under its headings: four identical,
 * sharp-cornered waves. Draws itself in.
 */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      data-squiggle=""
      viewBox="0 0 30 8"
      fill="none"
      aria-hidden="true"
      className={cn("h-2 w-[30px] text-muted-foreground/60", className)}
    >
      <path
        d="M1 6 4.5 2 8 6l3.5-4L15 6l3.5-4L22 6l3.5-4L29 6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/** Small copper capitals above a heading, e.g. THE TASTE COMES FIRST. */
export function Eyebrow({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p
      className={cn(
        "font-label text-[0.8rem] font-normal tracking-[0.14em] text-primary uppercase sm:text-sm",
        className
      )}
    >
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  as: Heading = "h2",
  squiggle = true,
  className,
  titleClassName,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  align?: "left" | "center"
  as?: "h1" | "h2" | "h3"
  squiggle?: boolean
  className?: string
  titleClassName?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        className={cn(
          "font-heading text-[1.85rem] leading-[1.15] font-normal tracking-[-0.01em] text-balance sm:text-[2.3rem] lg:text-[2.5rem]",
          titleClassName
        )}
      >
        {title}
      </Heading>
      {squiggle && <Squiggle className="mt-2" />}
    </div>
  )
}
