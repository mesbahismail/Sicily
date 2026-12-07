import type * as React from "react"

import Link from "next/link"

import { cn } from "@/lib/utils"
import { MapBand } from "@/components/sicily/map-band"
import { Newsletter } from "@/components/sicily/newsletter"
import { OpeningHours } from "@/components/sicily/opening-hours"
import { Reveal } from "@/components/sicily/reveal"
import { siteConfig } from "@/components/sicily/site-config"
import { SocialIcon } from "@/components/sicily/social-icons"
import { ThemeToggle } from "@/components/sicily/theme-toggle"

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 font-label text-[0.68rem] font-semibold tracking-[0.18em] text-primary uppercase">
      {children}
    </h3>
  )
}

/**
 * Map, newsletter, link columns and the large faded wordmark. Always dark,
 * in both the light and dark themes, as in the original design.
 */
export function SiteFooter({
  showMap = true,
  className,
}: {
  showMap?: boolean
  className?: string
}) {
  const { contact, footerLinks, social, credit, name } = siteConfig
  const year = new Date().getFullYear()

  return (
    <footer className={cn("bg-ink text-ink-foreground", className)}>
      {showMap && <MapBand />}

      <div className="px-gutter">
        <Reveal className="border-b border-white/10 py-14 sm:py-16">
          <OpeningHours />
        </Reveal>

        <Reveal className="border-b border-white/10 py-14 sm:py-16">
          <Newsletter />
        </Reveal>

        <Reveal
          delay={100}
          className="grid gap-10 py-14 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1.25fr_auto]"
        >
          <div>
            <ColumnTitle>More</ColumnTitle>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/85 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>Contact us</ColumnTitle>
            <address className="flex flex-col gap-2.5 text-white/85 not-italic">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="w-fit transition-colors hover:text-primary"
              >
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="w-fit transition-colors hover:text-primary"
              >
                {contact.email}
              </a>
              <span>
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
          </div>

          <div>
            <ColumnTitle>Follow us</ColumnTitle>
            <ul className="flex gap-2.5">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#2b2b2d] transition-[background-color,translate,color] duration-300 hover:-translate-y-0.5 hover:bg-copper hover:text-white"
                  >
                    <SocialIcon name={item.icon} className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {year} © {name}.
              <br />
              Made by{" "}
              <a
                href={credit.href}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/50 underline-offset-4 transition-colors hover:text-primary"
              >
                {credit.label}
              </a>
            </p>
          </div>

          <div className="lg:justify-self-end">
            <ColumnTitle>Theme</ColumnTitle>
            <ThemeToggle className="text-white/85 hover:text-primary" />
          </div>
        </Reveal>

        <Reveal variant="fade" className="pb-10 text-center">
          <Link
            href="/"
            data-wordmark=""
            className="inline-block font-serif text-[2.6rem] leading-none text-white/25 transition-colors duration-500 hover:text-white/45"
          >
            {name}
          </Link>
        </Reveal>
      </div>
    </footer>
  )
}
