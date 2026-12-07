import type * as React from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/sicily/reveal"
import { Squiggle } from "@/components/sicily/section-heading"
import { img } from "@/components/sicily/site-config"

/**
 * The copper band with a framed chef portrait rising out of it and a pull
 * quote, e.g. "If more of us valued food & cheer…".
 */
export function QuoteBand({
  quote = "If more of us valued food & cheer and song above hoarded gold, it would be a merrier world.",
  author = "Ben Burnley",
  role = "Chef & founder of Sicily",
  image = img("chef-quote.webp"),
  imageAlt = "Ben Burnley at the pass, saucing a plate",
  className,
}: {
  quote?: string
  author?: string
  role?: string
  image?: string
  imageAlt?: string
  className?: string
}) {
  return (
    <section className={cn("relative isolate pt-10 sm:pt-12", className)}>
      {/* the copper band starts a little below the portrait's top edge */}
      <div className="absolute inset-x-0 top-10 bottom-0 -z-10 overflow-hidden bg-copper sm:top-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgb(255_255_255/0.18),transparent_55%)]" />
      </div>

      <div className="grid items-center gap-10 pb-14 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] sm:gap-14 sm:pb-12 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] lg:gap-20 px-gutter">
        <div
          data-parallax=""
          style={{ "--parallax": "28px" } as React.CSSProperties}
          className="-mt-10 w-[78%] max-w-[22rem] sm:-mt-12 sm:w-full"
        >
        <Reveal
          variant="image"
          className="bg-background px-[9%] pb-[9%]"
        >
          <div className="group/img overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="aspect-[0.72] w-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
            />
          </div>
        </Reveal>
        </div>

        <Reveal as="figure" delay={150} className="relative text-white sm:mt-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[0.1em] -left-[0.22em] font-serif text-[10rem] leading-[0.75] text-white/25 italic select-none sm:text-[12rem] lg:text-[14rem]"
          >
            &ldquo;
          </span>
          <blockquote className="relative font-heading text-[1.5rem] leading-[1.3] text-balance sm:text-[1.75rem] lg:text-[2rem]">
            {quote}&rdquo;
          </blockquote>
          <Squiggle className="mt-5 text-white/60" />
          <figcaption className="mt-4">
            <span className="block font-label text-sm tracking-[0.1em] uppercase">
              {author}
            </span>
            <span className="mt-1 block font-label text-[0.6rem] font-semibold tracking-[0.2em] text-white/75 uppercase">
              {role}
            </span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
