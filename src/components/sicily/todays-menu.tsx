import { cn } from "@/lib/utils"
import { MenuItem } from "@/components/sicily/menu-item"
import { Reveal } from "@/components/sicily/reveal"
import { SectionHeading } from "@/components/sicily/section-heading"
import { SicilyLink } from "@/components/sicily/sicily-button"
import {
  img,
  todaysMenu,
  type MenuItem as MenuItemType,
  type NavItem,
} from "@/components/sicily/site-config"

/** "Today's menu": a chef collage bleeding off the left edge and three dishes. */
export function TodaysMenu({
  eyebrow = "Today's menu",
  title = "Enjoy the day's dish, straight from the chef to you.",
  items = todaysMenu,
  cta = { label: "Check the menu", href: "/menu" },
  images = { main: img("today-chef.jpg"), inset: img("today-plate.jpg") },
  className,
}: {
  eyebrow?: string
  title?: string
  items?: MenuItemType[]
  cta?: NavItem | null
  images?: { main: string; inset: string }
  className?: string
}) {
  return (
    <section
      className={cn(
        "grid items-center gap-12 pr-gutter py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-28",
        className
      )}
    >
      <div className="relative order-2 aspect-[0.93] w-full max-w-[34rem] lg:order-1 lg:max-w-none">
        <Reveal
          variant="image"
          className="group/img absolute bottom-0 left-0 h-[88%] w-[77%] overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.main}
            alt="A chef plating a dish"
            loading="lazy"
            className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
          />
        </Reveal>
        <Reveal
          variant="image"
          delay={250}
          className="group/img absolute top-0 right-0 h-[55%] w-[64%] bg-background pb-[3%] pl-[3%]"
        >
          <div className="size-full overflow-hidden shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.inset}
              alt="A plated dish on the pass"
              loading="lazy"
              className="size-full object-cover transition-transform duration-[1.6s] ease-(--ease-sicily) group-hover/img:scale-105"
            />
          </div>
        </Reveal>
      </div>

      <div className="order-1 pl-6 lg:order-2 lg:pl-0">
        <Reveal className="max-w-[26rem]">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <div className="mt-6">
            {items.map((item, index) => (
              <Reveal
                key={item.name + index}
                delay={150 + index * 90}
                className="border-b border-border last:border-b-0"
              >
                <MenuItem item={item} />
              </Reveal>
            ))}
          </div>
          {cta && (
            <SicilyLink href={cta.href} tone="ink" className="mt-8">
              {cta.label}
            </SicilyLink>
          )}
        </Reveal>
      </div>
    </section>
  )
}
