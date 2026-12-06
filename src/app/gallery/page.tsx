import type { Metadata } from "next"

import { Gallery } from "@/components/sicily/gallery"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside Sicily.",
}

export default function GalleryPage() {
  return (
    <>
      <SiteHeader transparent />
      <main>
        <Gallery />
      </main>
      <SiteFooter showMap={false} />
    </>
  )
}
