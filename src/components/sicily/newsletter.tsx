"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eyebrow, Squiggle } from "@/components/sicily/section-heading"
import { SicilyButton } from "@/components/sicily/sicily-button"

/**
 * "Our Weekly Newsletter" row from the footer. Wire `onSubscribe` to your
 * mailing-list provider; by default it just shows a thank-you state.
 */
export function Newsletter({
  eyebrow = "Save 20% in deals",
  title = "Our Weekly Newsletter",
  onSubscribe,
  className,
}: {
  eyebrow?: string
  title?: string
  onSubscribe?: (email: string) => void | Promise<void>
  className?: string
}) {
  const id = React.useId()
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get("email")
    if (typeof email !== "string" || !email) return
    setStatus("sending")
    await onSubscribe?.(email)
    setStatus("done")
  }

  return (
    <div
      className={cn(
        "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12",
        className
      )}
    >
      <div className="flex flex-col gap-2">
        <Eyebrow className="text-[0.72rem] sm:text-[0.78rem]">{eyebrow}</Eyebrow>
        <h2 className="font-heading text-[1.85rem] leading-tight sm:text-[2.15rem]">
          {title}
        </h2>
        <Squiggle className="mt-2 text-white/40" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4"
      >
        <div className="flex-1">
          <Label htmlFor={id} className="sr-only">
            Email address
          </Label>
          <Input
            id={id}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Type your email"
            disabled={status !== "idle"}
            className="h-12 rounded-none border-0 border-b border-white/35 bg-transparent px-0 font-label text-[0.72rem] tracking-[0.18em] text-white uppercase shadow-none placeholder:text-white/70 focus-visible:border-white focus-visible:ring-0 md:text-[0.72rem] dark:bg-transparent"
          />
        </div>
        <SicilyButton
          type="submit"
          tone="light"
          disabled={status !== "idle"}
          arrow={status !== "done"}
          className="sm:w-40"
        >
          {status === "done" ? (
            <span className="inline-flex items-center gap-2">
              <CheckIcon className="size-3.5" /> Subscribed
            </span>
          ) : status === "sending" ? (
            "Sending"
          ) : (
            "Subscribe"
          )}
        </SicilyButton>
      </form>
    </div>
  )
}
