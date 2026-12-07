"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LongArrow, SicilyLink } from "@/components/sicily/sicily-button"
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
  const glideRef = useGlidePast(discoverHref)

  return (
    <section
      ref={glideRef}
      data-splash=""
      aria-roledescription="carousel"
      aria-label="Highlights"
      tabIndex={-1}
      {...handlers}
      className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-ink text-white outline-none h-svh max-h-[64rem]"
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
        className="w-full pt-20 pb-28 px-gutter"
      >
        <div
          key={index}
          className="flex w-full flex-col items-start sm:max-w-[80vw] lg:max-w-[60vw]"
        >
          <p className="animate-sicily-rise font-label text-base tracking-[0.04em] text-primary uppercase [animation-delay:150ms] sm:text-lg">
            {slide.eyebrow}
          </p>
          <h1 className="mt-3 animate-sicily-rise font-heading text-[1.6rem] leading-[1.2] text-balance [animation-delay:300ms] sm:text-[2rem] lg:text-[2.35rem]">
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
        <div className="relative flex h-28 items-center justify-end px-gutter">
          <a
            href={discoverHref}
            onClick={(event) => {
              const target = document.querySelector<HTMLElement>(discoverHref)
              if (!target) return
              event.preventDefault()
              glideTo(target)
            }}
            className="group/discover absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-label text-[0.6rem] font-semibold tracking-[0.25em] text-white/80 uppercase transition-colors hover:text-white max-sm:left-6 max-sm:translate-x-0"
          >
            {discoverLabel}
            <span className="relative mt-3 size-9 rounded-full border-[1.5px] border-white/70 transition-colors group-hover/discover:border-white group-hover/discover:bg-white/10">
              <span className="absolute inset-x-0 -top-3.5 flex justify-center">
                <span className="animate-sicily-scroll">
                  <LongArrow direction="down" className="h-6.5" />
                </span>
              </span>
            </span>
          </a>

          <div className="flex items-center gap-4">
            <SlideCounter
              index={index}
              count={slides.length}
              className="font-serif text-lg italic"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-10 w-14 items-center justify-center text-white/80 transition-[color,translate] hover:-translate-x-0.5 hover:text-white"
              >
                <LongArrow className="rotate-180" />
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-white/40" />
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-10 w-14 items-center justify-center text-white/80 transition-[color,translate] hover:translate-x-0.5 hover:text-white"
              >
                <LongArrow />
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

/** Where `target` sits once scrolled to, honouring its scroll-margin-top. */
function targetY(target: HTMLElement) {
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  return target.getBoundingClientRect().top + window.scrollY - margin
}

let gliding = false

/**
 * One eased, uninterrupted scroll to `target` (about a second). Instant when
 * the visitor prefers reduced motion.
 */
function glideTo(target: HTMLElement, onDone?: () => void) {
  const to = targetY(target)
  const from = window.scrollY
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: to, behavior: "instant" })
    onDone?.()
    return
  }
  gliding = true
  const duration = 1100
  const start = performance.now()
  const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" })
    if (t < 1) requestAnimationFrame(step)
    else {
      // Swallow the tail of trackpad momentum before handing scrolling back.
      setTimeout(() => {
        gliding = false
        onDone?.()
      }, 350)
    }
  }
  requestAnimationFrame(step)
}

/**
 * While the hero is on screen, a single downward scroll (wheel, trackpad,
 * swipe or Page Down) glides smoothly past it to `href` in one motion.
 */
function useGlidePast(href: string) {
  const ref = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const hero = ref.current
    const target = href.startsWith("#")
      ? document.querySelector<HTMLElement>(href)
      : null
    if (!hero || !target) return

    const inHero = () => window.scrollY < targetY(target) - 4
    const go = () => {
      if (!gliding && inHero()) glideTo(target)
    }

    const onWheel = (event: WheelEvent) => {
      if (gliding) return event.preventDefault()
      if (event.deltaY > 0 && !event.ctrlKey && inHero()) {
        event.preventDefault()
        go()
      }
    }
    let touchY = 0
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0].clientY
    }
    const onTouchMove = (event: TouchEvent) => {
      if (gliding) return event.preventDefault()
      if (touchY - event.touches[0].clientY > 12 && inHero()) {
        event.preventDefault()
        go()
      }
    }
    const onKey = (event: KeyboardEvent) => {
      const field = (event.target as HTMLElement | null)?.closest(
        "input, textarea, select, [contenteditable]"
      )
      if (field || !inHero()) return
      if (["PageDown", " ", "ArrowDown"].includes(event.key) && !event.shiftKey) {
        event.preventDefault()
        go()
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: false })
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("keydown", onKey)
    }
  }, [href])

  return ref
}
