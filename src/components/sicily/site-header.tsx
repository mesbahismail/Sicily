"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/sicily/logo"
import { SicilyLink } from "@/components/sicily/sicily-button"
import { siteConfig, type NavItem } from "@/components/sicily/site-config"

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * Sicily's header, always pinned to the top. Pass `transparent` on pages that
 * open with a full-bleed photo: the header then floats over it in white for as
 * long as the photo is behind it, and turns solid once you scroll past it.
 */
export function SiteHeader({
  transparent = false,
  nav = siteConfig.nav,
  cta = siteConfig.cta,
}: {
  transparent?: boolean
  nav?: NavItem[]
  cta?: NavItem
}) {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const [scrolled, setScrolled] = React.useState(false)
  const [moved, setMoved] = React.useState(false)
  const headerRef = React.useRef<HTMLElement>(null)
  const [open, setOpen] = React.useState(false)
  const [pendingHref, setPendingHref] = React.useState<string | null>(null)

  React.useEffect(() => {
    // Over a full-bleed opener, stay transparent until it has scrolled out
    // from under the header; otherwise turn solid as soon as the page moves.
    const onScroll = () => {
      const opener = transparent
        ? document.querySelector("main")?.firstElementChild
        : null
      const headerHeight = headerRef.current?.offsetHeight ?? 0
      const threshold = opener
        ? opener.getBoundingClientRect().bottom + window.scrollY - headerHeight
        : 24
      setScrolled(window.scrollY >= threshold - 1)
      setMoved(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [transparent])

  // Navigate once the sheet has closed, so its scroll lock is released first.
  React.useEffect(() => {
    if (open || !pendingHref) return
    const timeout = setTimeout(() => {
      router.push(pendingHref)
      setPendingHref(null)
    }, 250)
    return () => clearTimeout(timeout)
  }, [open, pendingHref, router])

  const overlay = transparent && !scrolled

  return (
    <header
      ref={headerRef}
      data-overlay={overlay ? "" : undefined}
      className={cn(
        "group/header inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color,border-color] duration-500 ease-(--ease-sicily)",
        transparent ? "fixed" : "sticky",
        overlay
          ? cn(
              "border-b border-white/20 text-white",
              moved && "bg-black/35 backdrop-blur-md"
            )
          : "border-b border-border/70 bg-background/90 text-foreground shadow-[0_8px_30px_-20px_rgb(0_0_0/0.35)] backdrop-blur-md supports-backdrop-filter:bg-background/75",
        !transparent && !scrolled && "shadow-none"
      )}
    >
      <div className="flex h-18 items-center justify-between gap-6 sm:h-20 px-gutter">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="animate-sicily-fade rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((item, index) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                style={{ animationDelay: `${120 + index * 60}ms` }}
                className={cn(
                  "group/nav relative animate-sicily-fade py-2 font-label text-[0.7rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-300",
                  active
                    ? "text-primary"
                    : overlay
                      ? "text-white/90 hover:text-white"
                      : "text-foreground/85 hover:text-foreground"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-primary transition-transform duration-300 ease-(--ease-sicily)",
                    active ? "scale-100" : "scale-0 group-hover/nav:scale-100"
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <SicilyLink
            href={cta.href}
            size="sm"
            className="hidden animate-sicily-fade [animation-delay:450ms] sm:inline-flex"
          >
            {cta.label}
          </SicilyLink>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="group/menu flex h-10 items-center gap-2.5 rounded-sm px-1 font-label text-[0.7rem] font-semibold tracking-[0.2em] uppercase outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
            >
              Menu
              <span aria-hidden="true" className="flex w-4 flex-col items-end gap-[5px]">
                <span className="h-px w-4 bg-current transition-[width] duration-300 group-hover/menu:w-3" />
                <span className="h-px w-3 bg-current transition-[width] duration-300 group-hover/menu:w-4" />
              </span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="gap-0 border-l-0 bg-ink text-ink-foreground data-[side=right]:w-full data-[side=right]:sm:max-w-none"
            >
              <SheetHeader className="h-18 justify-center border-b border-white/10 px-gutter">
                <SheetTitle className="text-ink-foreground">
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-gutter pt-8">
                {nav.map((item, index) => {
                  const active = isActive(pathname, item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        setPendingHref(item.href)
                        setOpen(false)
                      }}
                      style={{ animationDelay: `${80 + index * 60}ms` }}
                      className={cn(
                        "flex animate-sicily-rise items-center border-b border-white/10 py-4 font-serif text-[1.75rem] leading-none transition-colors",
                        active ? "text-primary" : "text-ink-foreground hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
              <div className="mt-auto flex flex-col gap-6 px-gutter py-6">
                <SicilyLink
                  href={cta.href}
                  onClick={(event) => {
                    event.preventDefault()
                    setPendingHref(cta.href)
                    setOpen(false)
                  }}
                  className="w-full"
                >
                  {cta.label}
                </SicilyLink>
                <div className="flex flex-col gap-1 text-sm text-white/60">
                  <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>
                    {siteConfig.contact.phone}
                  </a>
                  <a href={`mailto:${siteConfig.contact.email}`}>
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
