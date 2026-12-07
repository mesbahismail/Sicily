import type { Metadata } from "next"

import { MenuList } from "@/components/sicily/menu-list"
import { PageHero } from "@/components/sicily/page-hero"
import { img } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "Our menu",
  description: "Antipasti, pasta, secondi, pizza and dolci at Sicily.",
}

export default function MenuPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Our menu"
          title={
            <>
              After a good dinner one can forgive anybody,
              <br className="max-sm:hidden" /> even one&apos;s own relations.
            </>
          }
          image={img("dinner-table.webp")}
        />
        <MenuList />
      </main>
      <SiteFooter />
    </>
  )
}
