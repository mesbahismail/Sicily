import type { Metadata } from "next"

import { Blog } from "@/components/sicily/blog"
import { PageHero } from "@/components/sicily/page-hero"
import { img } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

export const metadata: Metadata = {
  title: "Our blog",
  description: "Stories from Sicily's kitchen and dining room.",
}

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Our blog"
          title="Read the stories behind our unique taste & presentation"
          image={img("bistro-window.webp")}
        />
        <Blog />
      </main>
      <SiteFooter />
    </>
  )
}
