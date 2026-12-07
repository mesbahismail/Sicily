"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { MoonIcon, SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const STORAGE_KEY = "sicily-theme"

/**
 * Inline script for <head>: applies the saved theme before first paint so
 * dark mode never flashes light. Render it once in your root layout.
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  return () => observer.disconnect()
}

function useDark() {
  return React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => null
  )
}

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark")
  document.documentElement.classList.toggle("dark", next)
  try {
    localStorage.setItem(STORAGE_KEY, next ? "dark" : "light")
  } catch {
    // Storage can be unavailable (private mode); the switch still works.
  }
}

/** Sun in dark mode, moon in light mode, cross-fading as the theme flips. */
function ThemeIcon({ dark }: { dark: boolean | null }) {
  return (
    <span className="relative size-4">
      <SunIcon
        className={cn(
          "absolute inset-0 size-4 transition-[opacity,rotate] duration-500",
          dark ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
        )}
        strokeWidth={1.5}
      />
      <MoonIcon
        className={cn(
          "absolute inset-0 size-4 transition-[opacity,rotate] duration-500",
          dark ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
        )}
        strokeWidth={1.5}
      />
    </span>
  )
}

/** Switches Sicily between its light and dark variants. */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = useDark()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex items-center gap-2 font-label text-[0.65rem] font-semibold tracking-[0.2em] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <ThemeIcon dark={dark} />
      {dark ? "Light" : "Dark"}
    </button>
  )
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  window.addEventListener("resize", onChange)
  return () => {
    window.removeEventListener("scroll", onChange)
    window.removeEventListener("resize", onChange)
  }
}

/** True while a `[data-splash]` section (the home hero) fills the screen. */
function useOnSplash() {
  // Re-read on navigation: the splash mounts and unmounts with the page.
  usePathname()
  return React.useSyncExternalStore(
    subscribeScroll,
    () => {
      const splash = document.querySelector("[data-splash]")
      return !!splash && splash.getBoundingClientRect().bottom > window.innerHeight * 0.35
    },
    () => false
  )
}

/**
 * A square, sharp-cornered theme switch with a single hairline border,
 * pinned to the bottom-right corner. It stays out of the way over a
 * full-screen splash (`data-splash`, e.g. the home hero) and fades in once
 * you scroll past it. Render it once in your root layout.
 */
export function FloatingThemeToggle({ className }: { className?: string }) {
  const dark = useDark()
  const hidden = useOnSplash()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={cn(
        "fixed right-5 bottom-5 z-40 flex size-12 items-center justify-center rounded-none border border-foreground/20 bg-background text-foreground shadow-[0_14px_34px_-14px_rgb(0_0_0/0.55)] transition-[color,background-color,opacity,translate] duration-300 outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 sm:right-6 sm:bottom-6",
        hidden && "pointer-events-none translate-y-3 opacity-0",
        className
      )}
    >
      <ThemeIcon dark={dark} />
    </button>
  )
}
