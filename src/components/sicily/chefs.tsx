import { cn } from "@/lib/utils"
import { Reveal } from "@/components/sicily/reveal"
import { SectionHeading } from "@/components/sicily/section-heading"
import { chefs as defaultChefs, type Chef } from "@/components/sicily/site-config"

/** "Meet the talent behind the taste": a grid of chef portraits. */
export function Chefs({
  eyebrow = "Our chefs",
  title = "Meet the talent behind the taste",
  chefs = defaultChefs,
  className,
}: {
  eyebrow?: string
  title?: string
  chefs?: Chef[]
  className?: string
}) {
  return (
    <section className={cn("mx-auto max-w-[56rem] px-6 py-16 sm:py-24", className)}>
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} align="center" />
      </Reveal>
      <ul className="mt-12 grid grid-cols-1 gap-x-7 gap-y-10 min-[480px]:grid-cols-2 sm:mt-14 md:grid-cols-3">
        {chefs.map((chef, index) => (
          <Reveal
            as="li"
            key={chef.name}
            delay={(index % 3) * 110}
            className="group/chef text-center"
          >
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={chef.image}
                alt={chef.name}
                loading="lazy"
                data-parallax-img=""
                className="aspect-[1.48] w-full object-cover grayscale-[20%] transition-[scale,filter] duration-[1.2s] ease-(--ease-sicily) group-hover/chef:scale-[1.06] group-hover/chef:grayscale-0"
              />
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-copper transition-transform duration-700 ease-(--ease-sicily) group-hover/chef:scale-x-100" />
            </div>
            <h3 className="mt-4 font-heading text-lg">{chef.name}</h3>
            <p className="mt-1 font-label text-[0.6rem] font-semibold tracking-[0.2em] text-primary uppercase">
              {chef.role}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
