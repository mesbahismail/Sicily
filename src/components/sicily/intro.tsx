import * as React from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/sicily/reveal"
import { SectionHeading } from "@/components/sicily/section-heading"
import { SicilyLink } from "@/components/sicily/sicily-button"
import { img, type NavItem } from "@/components/sicily/site-config"

/**
 * Two overlapping photos: a large one bleeding off the page edge and a
 * smaller framed one tucked under its corner. Proportions follow the design
 * at every width.
 */
export function Collage({
  main,
  inset,
  mainAlt = "",
  insetAlt = "",
  side = "right",
  className,
}: {
  main: string
  inset: string
  mainAlt?: string
  insetAlt?: string
  /** Which page edge the large photo bleeds off. */
  side?: "left" | "right"
  className?: string
}) {
  const right = side === "right"
  return (
    <div className={cn("relative aspect-[1.2/1] w-full", className)}>
      <Reveal
        variant="image"
        className={cn(
          "group/img absolute top-0 h-[79%] w-[83%] overflow-hidden",
          right ? "right-0" : "left-0"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={main}
          alt={mainAlt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
        />
      </Reveal>
      <Reveal
        variant="image"
        delay={250}
        className={cn(
          "group/img absolute bottom-0 h-[43%] w-[42%] bg-background",
          right ? "left-0 pt-[2.6%] pr-[2.6%]" : "right-0 pt-[2.6%] pl-[2.6%]"
        )}
      >
        <div className="size-full overflow-hidden shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={inset}
            alt={insetAlt}
            loading="lazy"
            className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
          />
        </div>
      </Reveal>
    </div>
  )
}

/**
 * Heading, copy and button beside a photo collage. Used for "The taste comes
 * first" on the home page and "The idea behind" on the about page.
 */
export function Intro({
  id,
  eyebrow = "The taste comes first",
  title = "Pull up a chair. Take a taste. Join us. Life is so endlessly",
  body = "Morbi semper nulla ut metus vestibulum, at scelerisque leo tristique. Nullam et ex orci. Proin laoreet pharetra sollicitudin. Donec ultricies pretium elementum.",
  cta = { label: "Check the menu", href: "/menu" },
  images = { main: img("dining.jpg"), inset: img("plates.jpg") },
  className,
}: {
  id?: string
  eyebrow?: string
  title?: React.ReactNode
  body?: React.ReactNode
  cta?: NavItem | null
  images?: { main: string; inset: string; mainAlt?: string; insetAlt?: string }
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "grid scroll-mt-20 items-center gap-12 pl-gutter py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:py-28",
        className
      )}
    >
      <div className="pr-6 lg:pr-0">
        <Reveal className="max-w-[27rem]">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <p className="mt-6 text-[0.95rem] leading-[1.75] font-bold text-muted-foreground">
            {body}
          </p>
          {cta && (
            <SicilyLink href={cta.href} tone="ink" className="mt-9">
              {cta.label}
            </SicilyLink>
          )}
        </Reveal>
      </div>
      <div className="pl-10 sm:pl-20 lg:pl-0">
        <Collage
          main={images.main}
          inset={images.inset}
          mainAlt={images.mainAlt}
          insetAlt={images.insetAlt}
        />
      </div>
    </section>
  )
}
