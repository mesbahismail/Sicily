"use client"

import * as React from "react"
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

/** Switches Sicily between its light and dark variants. */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => null
  )

  function toggle() {
    const next = !document.documentElement.classList.contains("dark")
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light")
    } catch {
      // Storage can be unavailable (private mode); the switch still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex items-center gap-2 font-label text-[0.65rem] font-semibold tracking-[0.2em] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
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
      {dark ? "Light" : "Dark"}
    </button>
  )
}
