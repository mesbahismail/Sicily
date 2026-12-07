import type { Metadata } from "next"

import { Chefs } from "@/components/sicily/chefs"
import { Features } from "@/components/sicily/features"
import { Intro } from "@/components/sicily/intro"
import { img } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "About us",
  description: "The idea behind Sicily, and the chefs who cook for you.",
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Intro
          eyebrow="The idea behind"
          title="We are better people when We have less on our plate."
          images={{
            main: img("evening-interior.webp"),
            inset: img("dinner-table.webp"),
            mainAlt: "Sicily's dining room",
            insetAlt: "Steak, burrata and pasta shared at the table",
          }}
        />
        <div aria-hidden="true" className="mx-auto h-px w-12 bg-border" />
        <Chefs />
        <Features />
      </main>
      <SiteFooter />
    </>
  )
}
