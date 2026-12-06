"use client"

import * as React from "react"

/**
 * Shared slider state for the hero and gallery: index, autoplay that pauses
 * on hover, focus, hidden tabs and reduced motion, plus swipe and arrow keys.
 */
export function useSlider(count: number, { interval = 7000, autoplay = true } = {}) {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const touchX = React.useRef<number | null>(null)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const go = React.useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  )
  const next = React.useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = React.useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count]
  )

  const playing = autoplay && !paused && !reduced && count > 1

  React.useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (document.visibilityState === "visible") next()
    }, interval)
    return () => clearTimeout(timer)
  }, [playing, interval, index, next])

  const handlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "ArrowRight") next()
      if (event.key === "ArrowLeft") prev()
    },
    onTouchStart: (event: React.TouchEvent) => {
      touchX.current = event.touches[0]?.clientX ?? null
    },
    onTouchEnd: (event: React.TouchEvent) => {
      if (touchX.current === null) return
      const delta = (event.changedTouches[0]?.clientX ?? 0) - touchX.current
      if (Math.abs(delta) > 40) {
        if (delta < 0) next()
        else prev()
      }
      touchX.current = null
    },
  }

  return { index, go, next, prev, playing, interval, handlers }
}

export function SlideCounter({
  index,
  count,
  className,
}: {
  index: number
  count: number
  className?: string
}) {
  return (
    <span
      aria-live="polite"
      className={className}
    >
      <span className="sr-only">Slide </span>
      <span key={index} className="inline-block animate-sicily-rise [animation-duration:.5s]">
        {index + 1}
      </span>
      <span aria-hidden="true">/</span>
      <span className="sr-only"> of </span>
      {count}
    </span>
  )
}
