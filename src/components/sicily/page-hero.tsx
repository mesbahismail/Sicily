import * as React from "react"

import { cn } from "@/lib/utils"
import { Eyebrow, Squiggle } from "@/components/sicily/section-heading"
import { img } from "@/components/sicily/site-config"

/**
 * The dark photo banner that opens inner pages: OUR MENU, BOOK A TABLE,
 * OUR BLOG, Contact us…
 */
export function PageHero({
  eyebrow,
  title,
  image = img("lake-terrace.webp"),
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  image?: string
  className?: string
}) {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-[18rem] items-center justify-center overflow-hidden bg-ink px-gutter py-20 text-center text-white sm:min-h-[22rem]",
        className
      )}
    >
      <div data-hero-bg="" className="absolute -inset-y-16 inset-x-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="size-full animate-sicily-kenburns object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.65),rgb(0_0_0/0.4)_75%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-transparent to-black/30" />
      <div data-hero-fade="" className="flex max-w-5xl flex-col items-center [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
        {eyebrow && (
          <Eyebrow className="animate-sicily-rise text-base sm:text-lg [animation-delay:100ms]">
            {eyebrow}
          </Eyebrow>
        )}
        <h1 className="mt-2 animate-sicily-rise font-heading text-[1.85rem] leading-[1.2] text-balance [animation-delay:220ms] sm:text-[min(2.4rem,calc((100vw-3rem)/23))] lg:text-[min(2.65rem,calc((100vw-3rem)/23))]">
          {title}
        </h1>
        <Squiggle className="mt-5 animate-sicily-fade text-white/50 [animation-delay:500ms]" />
      </div>
    </section>
  )
}
