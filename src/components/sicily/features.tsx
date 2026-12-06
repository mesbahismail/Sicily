import { AwardIcon, LeafIcon, TimerIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/sicily/reveal"
import { features as defaultFeatures, type Feature } from "@/components/sicily/site-config"

const icons: Record<Feature["icon"], LucideIcon> = {
  quality: AwardIcon,
  taste: LeafIcon,
  service: TimerIcon,
}

/** High Quality / Royal Taste / Quick Service, on the muted band. */
export function Features({
  items = defaultFeatures,
  className,
}: {
  items?: Feature[]
  className?: string
}) {
  return (
    <section className={cn("bg-muted py-16 sm:py-20", className)}>
      <ul className="mx-auto grid max-w-4xl gap-12 px-6 sm:grid-cols-3 sm:gap-8">
        {items.map((feature, index) => {
          const Icon = icons[feature.icon]
          return (
            <Reveal
              as="li"
              key={feature.title}
              delay={index * 120}
              className="group/feature flex flex-col items-center text-center"
            >
              <span className="flex size-10 items-center justify-center text-primary transition-transform duration-500 ease-(--ease-sicily) group-hover/feature:-translate-y-1 group-hover/feature:rotate-[-8deg]">
                <Icon className="size-6" strokeWidth={1.25} />
              </span>
              <h3 className="mt-3 font-heading text-xl">{feature.title}</h3>
              <p className="mt-2 max-w-[15rem] text-[0.85rem] leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
