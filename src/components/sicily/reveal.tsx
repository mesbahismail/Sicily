"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type RevealProps<T extends React.ElementType> = {
  as?: T
  /** up (default), fade, left, right, or image (a clip-path wipe). */
  variant?: "up" | "fade" | "left" | "right" | "image"
  /** Delay in milliseconds, handy for staggering siblings. */
  delay?: number
  className?: string
  children?: React.ReactNode
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">

/**
 * Fades and lifts its children in as they scroll into view. In browsers with
 * CSS scroll timelines the motion is tied to the scroll position (pure CSS);
 * elsewhere it plays once when the element enters the viewport. Markup is
 * visible without JavaScript, and motion is skipped for prefers-reduced-motion.
 */
export function Reveal<T extends React.ElementType = "div">({
  as,
  variant = "up",
  delay = 0,
  className,
  children,
  style,
  ...props
}: RevealProps<T>) {
  const Comp = (as ?? "div") as React.ElementType
  const ref = React.useRef<HTMLElement>(null)

  // State lives on the DOM node (data-reveal), so revealing never re-renders.
  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    const show = () => node.setAttribute("data-reveal", "shown")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Browsers with scroll timelines animate this in pure CSS (see globals.css).
    if (!reduced && CSS.supports?.("animation-timeline: view()")) return
    if (
      typeof IntersectionObserver === "undefined" ||
      reduced
    ) {
      show()
      return
    }
    // Already on screen at load: leave it visible, no flash.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      show()
      return
    }
    // Hide instantly (no transition), then animate in when scrolled to.
    node.style.transition = "none"
    node.setAttribute("data-reveal", "hidden")
    void node.offsetWidth
    node.style.transition = ""
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show()
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Comp
      ref={ref}
      data-reveal-variant={variant}
      className={cn(className)}
      style={
        {
          ...style,
          "--reveal-delay": `${delay}ms`,
          "--reveal-start": `${Math.min(delay / 10, 40)}%`,
        } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </Comp>
  )
}
