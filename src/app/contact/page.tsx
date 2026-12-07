import type { Metadata } from "next"

import { Contact } from "@/components/sicily/contact"
import { PageHero } from "@/components/sicily/page-hero"
import { img } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, write or visit Sicily.",
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title="Contact us" image={img("courtyard.webp")} />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
