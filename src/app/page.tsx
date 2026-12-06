import { Features } from "@/components/sicily/features"
import { Hero } from "@/components/sicily/hero"
import { Intro } from "@/components/sicily/intro"
import { QuoteBand } from "@/components/sicily/quote-band"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"
import { TodaysMenu } from "@/components/sicily/todays-menu"

export default function HomePage() {
  return (
    <>
      <SiteHeader transparent />
      <main>
        <Hero />
        <Intro id="discover" />
        <div aria-hidden="true" className="mx-auto h-px w-12 bg-border" />
        <QuoteBand className="mt-16 sm:mt-24" />
        <TodaysMenu />
        <Features />
      </main>
      <SiteFooter />
    </>
  )
}
