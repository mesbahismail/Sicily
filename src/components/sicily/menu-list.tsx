import type * as React from "react"

import { cn } from "@/lib/utils"
import { MenuItem } from "@/components/sicily/menu-item"
import { Reveal } from "@/components/sicily/reveal"
import { menu as defaultMenu, type MenuCategory } from "@/components/sicily/site-config"

/**
 * The full menu: one centred copper heading per course, a two-photo collage
 * (as in "Today's menu") on the left and the dishes on the right, in two
 * equal columns. A long course continues under the photos, so both columns
 * end at about the same height. On phones everything stacks: photos, then
 * every dish in order.
 */
export function MenuList({
  categories = defaultMenu,
  perColumn,
  className,
}: {
  categories?: MenuCategory[]
  /**
   * How many dishes sit beside the photos before the rest move under them.
   * By default the split balances both columns: the collage is about five
   * dishes tall, so a course of 8 puts 7 on the right and 1 under the photos.
   */
  perColumn?: number
  className?: string
}) {
  return (
    <section className={cn("px-gutter py-16 sm:py-24", className)}>
      {categories.map((category, index) => {
        const split = perColumn ?? Math.ceil((category.items.length + 5) / 2)
        const beside = category.items.slice(0, split)
        const under = category.items.slice(split)
        // The photos fill the left column until the dishes under them begin,
        // which end on the same row as the last dish on the right.
        const photoRows = Math.max(1, split - under.length)
        return (
          <div
            key={category.title}
            id={category.title.toLowerCase().replace(/[^a-z]+/g, "-")}
            className={cn(
              "scroll-mt-24",
              index > 0 && "mt-14 border-t border-border pt-14 sm:mt-16 sm:pt-16"
            )}
          >
            <Reveal
              as="h2"
              className="text-center font-label text-xl tracking-[0.12em] text-primary uppercase sm:text-2xl lg:text-[1.7rem]"
            >
              {category.title}
            </Reveal>
            <div
              style={{ "--photo-rows": photoRows } as React.CSSProperties}
              className="mt-8 grid gap-x-16 sm:mt-10 sm:grid-cols-2"
            >
              {category.images && (
                <div className="relative mb-10 aspect-[1.4] w-full max-w-[34rem] sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:mt-3.5 lg:mb-6 lg:aspect-auto lg:h-auto lg:min-h-72 lg:max-w-none lg:[grid-row:1/span_var(--photo-rows)]">
                  <Reveal
                    variant="image"
                    className="group/img absolute bottom-0 left-0 h-[86%] w-[76%] overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={category.images.main}
                      alt={category.images.alt ?? ""}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
                    />
                  </Reveal>
                  <Reveal
                    variant="image"
                    delay={250}
                    className="group/img absolute top-0 right-0 h-[55%] w-[60%] bg-background pb-[3%] pl-[3%]"
                  >
                    <div className="size-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={category.images.inset}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
                      />
                    </div>
                  </Reveal>
                </div>
              )}
              {/* every dish sits on a shared row, so the two columns line up */}
              {beside.map((item, i) => (
                <Reveal
                  key={item.name + i}
                  delay={i * 60}
                  style={{ "--row": i + 1 } as React.CSSProperties}
                  className="lg:col-start-2 lg:[grid-row:var(--row)]"
                >
                  <MenuItem item={item} />
                </Reveal>
              ))}
              {under.map((item, i) => (
                <Reveal
                  key={item.name + i}
                  delay={i * 60}
                  style={{ "--row": photoRows + i + 1 } as React.CSSProperties}
                  className="lg:col-start-1 lg:[grid-row:var(--row)]"
                >
                  <MenuItem item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
