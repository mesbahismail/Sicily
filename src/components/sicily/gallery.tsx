"use client"

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { gallery as defaultGallery } from "@/components/sicily/site-config"
import { SlideCounter, useSlider } from "@/components/sicily/use-slider"

/**
 * Full-screen photo gallery with the boxed "← 1/6 →" control. Pair it with
 * <SiteHeader transparent />.
 */
export function Gallery({
  images = defaultGallery,
  interval = 6000,
  className,
}: {
  images?: { image: string; alt: string }[]
  interval?: number
  className?: string
}) {
  const { index, next, prev, go, playing, handlers } = useSlider(images.length, {
    interval,
  })

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Gallery"
      tabIndex={-1}
      {...handlers}
      className={cn(
        "relative isolate h-svh max-h-[60rem] min-h-[34rem] overflow-hidden bg-ink outline-none",
        className
      )}
    >
      {images.map((item, i) => (
        <figure
          key={item.image + i}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 -z-10 transition-[opacity,scale] duration-[1300ms] ease-(--ease-sicily)",
            i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.alt}
            loading={i === 0 ? "eager" : "lazy"}
            className={cn(
              "size-full object-cover",
              i === index && "animate-sicily-kenburns [animation-duration:14s]"
            )}
          />
        </figure>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/5 to-black/35" />

      <p className="sr-only" aria-live="polite">
        {images[index]?.alt}
      </p>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 pb-10 sm:pb-14">
        <div className="flex animate-sicily-rise items-center bg-white text-[#2b2b2d] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] [animation-delay:300ms]">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="flex h-12 w-14 items-center justify-center transition-[translate,color] hover:-translate-x-0.5 hover:text-primary"
          >
            <ArrowLeftIcon className="size-4" strokeWidth={1.5} />
          </button>
          <SlideCounter
            index={index}
            count={images.length}
            className="min-w-12 text-center font-serif text-lg italic"
          />
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="flex h-12 w-14 items-center justify-center transition-[translate,color] hover:translate-x-0.5 hover:text-primary"
          >
            <ArrowRightIcon className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex gap-2" role="tablist" aria-label="Choose a photo">
          {images.map((item, i) => (
            <button
              key={item.image + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1}`}
              onClick={() => go(i)}
              className="relative h-0.5 w-8 overflow-hidden bg-white/35 transition-colors hover:bg-white/60"
            >
              {i === index && (
                <span
                  key={`${index}-${playing}`}
                  className={cn(
                    "absolute inset-0 origin-left bg-white",
                    playing ? "animate-[sicily-progress_linear_both]" : ""
                  )}
                  style={{ animationDuration: `${interval}ms` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
