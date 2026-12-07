import type { Metadata } from "next"
import Link from "next/link"

import registry from "../../../registry.json"
import { CopyCommand } from "@/components/site/copy-command"
import { Reveal } from "@/components/sicily/reveal"
import { SectionHeading } from "@/components/sicily/section-heading"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"
import { LongArrow } from "@/components/sicily/sicily-button"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Install the Sicily template or any of its blocks with the shadcn CLI.",
}

const REPO = "mesbahismail/Sicily"

const previews: Record<string, string> = {
  template: "/",
  header: "/",
  footer: "/",
  hero: "/",
  intro: "/#discover",
  "quote-band": "/",
  "todays-menu": "/",
  features: "/about",
  "page-hero": "/menu",
  menu: "/menu",
  chefs: "/about",
  reservation: "/book",
  gallery: "/gallery",
  blog: "/blog",
  post: "/blog/merchants-might-be-princes",
  contact: "/contact",
  "not-found": "/404",
}

export default function BlocksPage() {
  return (
    <>
      <SiteHeader />
      <main className="py-16 sm:py-24 px-gutter">
        <div className="flex max-w-2xl flex-col gap-6">
          <SectionHeading
            as="h1"
            eyebrow="shadcn registry"
            title="Sicily blocks"
          />
          <p className="text-muted-foreground sm:text-lg">
            A free, open-source restaurant template for shadcn/ui. Install the
            whole site or pick individual blocks straight from GitHub. They use
            your project&apos;s own shadcn components and theme tokens.
          </p>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <p>Get the full template with the Sicily theme and fonts:</p>
            <CopyCommand
              command={`npx shadcn@latest add ${REPO}/template ${REPO}/font-caslon ${REPO}/font-oswald`}
            />
          </div>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {registry.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.name}
              delay={(index % 3) * 80}
              className="flex flex-col gap-4 border border-border bg-card p-6 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="font-heading text-xl">{item.title}</h2>
                  <p className="font-label text-[0.62rem] tracking-[0.18em] text-primary uppercase">
                    {item.type.replace("registry:", "")}
                  </p>
                </div>
                {previews[item.name] && (
                  <Link
                    href={previews[item.name]}
                    // The 404 demo is meant to be missing; don't prefetch it.
                    prefetch={item.name === "not-found" ? false : undefined}
                    className="flex items-center gap-2 font-label text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-primary"
                  >
                    Preview
                    <LongArrow />
                  </Link>
                )}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <CopyCommand command={`npx shadcn@latest add ${REPO}/${item.name}`} />
            </Reveal>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  )
}
