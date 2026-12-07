import type { Metadata } from "next"

import { PageHero } from "@/components/sicily/page-hero"
import { ReservationForm } from "@/components/sicily/reservation-form"
import { img } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "Book a table",
  description: "Reserve a table at Sicily.",
}

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Book a table"
          title="Let food be thy medicine and medicine be thy food."
          image={img("table-setting.webp")}
        />
        <ReservationForm />
      </main>
      <SiteFooter />
    </>
  )
}
