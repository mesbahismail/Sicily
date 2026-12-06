"use client"

import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { SicilyLink } from "@/components/sicily/sicily-button"
import { heroSlides, type Slide } from "@/components/sicily/site-config"
import { SlideCounter, useSlider } from "@/components/sicily/use-slider"

/**
 * Full-screen home hero: cross-fading photos with a slow zoom, the slide's
 * eyebrow, quote and button, a "Discover" scroll cue and slide controls.
 * Use it with <SiteHeader transparent /> so the header floats over it.
 */
export function Hero({
  slides = heroSlides,
  interval = 7000,
  discoverHref = "#discover",
  discoverLabel = "Discover Sicily",
}: {
  slides?: Slide[]
  interval?: number
  discoverHref?: string
  discoverLabel?: string
}) {
  const { index, next, prev, playing, handlers } = useSlider(slides.length, {
    interval,
  })
  const slide = slides[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      tabIndex={-1}
      {...handlers}
      className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-ink text-white outline-none h-svh max-h-[64rem]"
    >
      <div data-hero-bg="" className="absolute inset-0 -z-10">
      {slides.map((item, i) => (
        <div
          key={item.image + i}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 -z-10 transition-opacity duration-[1400ms] ease-(--ease-sicily)",
            i === index ? "opacity-100" : "opacity-0"
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={i === index ? `active-${index}` : `idle-${i}`}
            src={item.image}
            alt=""
            fetchPriority={i === 0 ? "high" : "auto"}
            loading={i === 0 ? "eager" : "lazy"}
            className={cn(
              "size-full object-cover",
              i === index && "animate-sicily-kenburns [animation-duration:12s]"
            )}
          />
        </div>
      ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

      <div
        data-hero-fade=""
        className="mx-auto w-full max-w-[75rem] px-6 pb-36 sm:pb-40 xl:px-0"
      >
        <div key={index} className="flex max-w-[58rem] flex-col items-start">
          <p className="animate-sicily-rise font-label text-lg tracking-[0.04em] text-primary uppercase [animation-delay:150ms] sm:text-xl">
            {slide.eyebrow}
          </p>
          <h1 className="mt-3 animate-sicily-rise font-heading text-[2.15rem] leading-[1.18] text-balance [animation-delay:300ms] sm:text-5xl lg:text-[3.35rem]">
            {slide.title}
          </h1>
          {slide.cta && (
            <SicilyLink
              href={slide.cta.href}
              tone="light"
              className="mt-8 animate-sicily-rise [animation-delay:480ms]"
            >
              {slide.cta.label}
            </SicilyLink>
          )}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="relative mx-auto flex h-28 max-w-[75rem] items-center justify-end px-6 xl:px-0">
          <a
            href={discoverHref}
            className="group/discover absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-label text-[0.6rem] font-semibold tracking-[0.25em] text-white/80 uppercase transition-colors hover:text-white max-sm:left-6 max-sm:translate-x-0"
          >
            {discoverLabel}
            <span className="flex size-8 items-center justify-center rounded-full border border-white/60 transition-colors group-hover/discover:border-white group-hover/discover:bg-white/10">
              <ArrowDownIcon className="size-3.5 animate-sicily-scroll" strokeWidth={1.5} />
            </span>
          </a>

          <div className="flex items-center gap-4">
            <SlideCounter
              index={index}
              count={slides.length}
              className="font-serif text-lg italic"
            />
            <div className="flex items-center">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex size-10 items-center justify-center text-white/80 transition-[color,translate] hover:-translate-x-0.5 hover:text-white"
              >
                <ArrowLeftIcon className="size-4" strokeWidth={1.5} />
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-white/40" />
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex size-10 items-center justify-center text-white/80 transition-[color,translate] hover:translate-x-0.5 hover:text-white"
              >
                <ArrowRightIcon className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
        {/* autoplay progress */}
        <div className="h-px w-full bg-white/10">
          <div
            key={`${index}-${playing}`}
            className={cn(
              "h-full origin-left bg-copper",
              playing ? "animate-[sicily-progress_linear_both]" : "scale-x-0"
            )}
            style={{ animationDuration: `${interval}ms` }}
          />
        </div>
      </div>
    </section>
  )
}
