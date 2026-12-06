import { Eyebrow } from "@/components/sicily/section-heading"
import { SicilyLink } from "@/components/sicily/sicily-button"
import { img } from "@/components/sicily/site-config"

/** ERROR 404: "Oh no… sounds like there's too much salt in this dish!" */
export function NotFoundHero({
  eyebrow = "Error 404",
  title = "Oh no… sounds like there’s too much salt in this dish!",
  cta = { label: "Hurry, home", href: "/" },
  image = img("burger.jpg"),
}: {
  eyebrow?: string
  title?: string
  cta?: { label: string; href: string }
  image?: string
}) {
  return (
    <section className="relative isolate flex h-svh max-h-[60rem] min-h-[36rem] items-center overflow-hidden bg-[#1c1c1e] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full animate-sicily-kenburns object-cover object-[72%_50%] [animation-duration:12s]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-transparent max-md:bg-black/45" />
      <div className="mx-auto w-full max-w-[75rem] px-6 pt-16 xl:px-0">
        <div className="max-w-[34rem]">
          <Eyebrow className="animate-sicily-rise text-lg tracking-[0.04em] [animation-delay:150ms] sm:text-xl">
            {eyebrow}
          </Eyebrow>
          <h1 className="mt-3 animate-sicily-rise font-heading text-[2.15rem] leading-[1.2] text-balance [animation-delay:300ms] sm:text-5xl">
            {title}
          </h1>
          <SicilyLink
            href={cta.href}
            tone="light"
            className="mt-8 animate-sicily-rise [animation-delay:450ms]"
          >
            {cta.label}
          </SicilyLink>
        </div>
      </div>
    </section>
  )
}
