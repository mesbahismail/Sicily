"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/components/sicily/site-config"

type Day = { day: string; times: string[] }

const noSubscribe = () => () => {}

/**
 * A minimal week of opening hours for dark bands such as the footer: day
 * names in small capitals, times in italic serif, hairline dividers, and
 * today picked out in copper. Expects `hours` Monday first.
 */
export function OpeningHours({
  title = "Opening hours",
  hours = siteConfig.hours,
  className,
}: {
  title?: string
  hours?: Day[]
  className?: string
}) {
  // Monday = 0. Null while server rendering, so the markup matches on hydration.
  const today = React.useSyncExternalStore(
    noSubscribe,
    () => (new Date().getDay() + 6) % 7,
    () => null
  )

  return (
    <section aria-label={title} className={cn("text-center", className)}>
      <h2 className="font-label text-[0.7rem] font-medium tracking-[0.3em] text-white/60 uppercase">
        {title}
      </h2>
      <dl className="mt-8 grid grid-cols-2 gap-y-8 sm:grid-cols-4 lg:grid-cols-7 lg:gap-y-0">
        {hours.map(({ day, times }, i) => {
          const isToday = i === today
          const closed = times.length === 1 && /closed/i.test(times[0])
          return (
            <div
              key={day}
              className="flex flex-col items-center gap-2 px-3 lg:border-l lg:border-white/10 lg:first:border-l-0"
            >
              <dt
                className={cn(
                  "font-label text-[0.65rem] font-semibold tracking-[0.22em] uppercase",
                  isToday ? "text-primary" : "text-white/85"
                )}
              >
                {day}
                {isToday && <span className="sr-only"> (today)</span>}
              </dt>
              {times.map((time) => (
                <dd
                  key={time}
                  className={cn(
                    "font-serif text-[0.85rem] whitespace-nowrap italic xl:text-[0.95rem]",
                    closed ? "text-white/40" : "text-white/75"
                  )}
                >
                  {time}
                </dd>
              ))}
            </div>
          )
        })}
      </dl>
    </section>
  )
}
