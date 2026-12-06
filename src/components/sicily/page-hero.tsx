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
  image = img("restaurant.jpg"),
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
        "relative isolate flex min-h-[18rem] items-center justify-center overflow-hidden bg-ink px-6 py-20 text-center text-white sm:min-h-[22rem]",
        className
      )}
    >
      <div data-hero-bg="" className="absolute -inset-y-16 inset-x-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="size-full animate-sicily-kenburns object-cover opacity-60 blur-[2px] grayscale-[35%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[#1f1f21]/70" />
      <div data-hero-fade="" className="flex max-w-3xl flex-col items-center">
        {eyebrow && (
          <Eyebrow className="animate-sicily-rise text-base sm:text-lg [animation-delay:100ms]">
            {eyebrow}
          </Eyebrow>
        )}
        <h1 className="mt-2 animate-sicily-rise font-heading text-[2rem] leading-[1.2] text-balance [animation-delay:220ms] sm:text-[2.6rem] lg:text-[2.9rem]">
          {title}
        </h1>
        <Squiggle className="mt-5 animate-sicily-fade text-white/50 [animation-delay:500ms]" />
      </div>
    </section>
  )
}
