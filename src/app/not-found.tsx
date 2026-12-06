import type { Metadata } from "next"

import { NotFoundHero } from "@/components/sicily/not-found-hero"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <>
      <SiteHeader transparent />
      <main>
        <NotFoundHero />
      </main>
    </>
  )
}
