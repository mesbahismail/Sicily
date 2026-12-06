import { cn } from "@/lib/utils"
import { MenuItem } from "@/components/sicily/menu-item"
import { Reveal } from "@/components/sicily/reveal"
import { menu as defaultMenu, type MenuCategory } from "@/components/sicily/site-config"

/** The full menu: one centred copper heading per course, dishes in two columns. */
export function MenuList({
  categories = defaultMenu,
  className,
}: {
  categories?: MenuCategory[]
  className?: string
}) {
  return (
    <section className={cn("mx-auto max-w-[56rem] px-6 py-16 sm:py-24", className)}>
      {categories.map((category, index) => (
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
            className="text-center font-label text-lg tracking-[0.12em] text-primary uppercase sm:text-xl"
          >
            {category.title}
          </Reveal>
          <div className="mt-8 grid gap-x-16 sm:mt-10 sm:grid-cols-2">
            {category.items.map((item, itemIndex) => (
              <Reveal key={item.name + itemIndex} delay={(itemIndex % 2) * 100 + Math.floor(itemIndex / 2) * 60}>
                <MenuItem item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
