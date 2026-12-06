"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  fieldClassName,
  textareaClassName,
} from "@/components/sicily/field-styles"
import { Reveal } from "@/components/sicily/reveal"
import { Eyebrow, Squiggle } from "@/components/sicily/section-heading"
import { SicilyButton } from "@/components/sicily/sicily-button"
import { siteConfig } from "@/components/sicily/site-config"

export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

const fields = [
  { name: "name", placeholder: "Name", type: "text", autoComplete: "name" },
  { name: "email", placeholder: "Email", type: "email", autoComplete: "email" },
  { name: "subject", placeholder: "Subject", type: "text", autoComplete: "off" },
] as const

/** Contact details beside a message form. Wire `onSend` to your backend. */
export function Contact({
  contact = siteConfig.contact,
  onSend,
  className,
}: {
  contact?: typeof siteConfig.contact
  onSend?: (message: ContactMessage) => void | Promise<void>
  className?: string
}) {
  const id = React.useId()
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus("sending")
    await onSend?.(Object.fromEntries(new FormData(form)) as ContactMessage)
    form.reset()
    setStatus("done")
  }

  const linkClass =
    "w-fit font-serif text-[1.45rem] leading-snug underline decoration-foreground/40 decoration-1 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary sm:text-[1.6rem]"

  return (
    <section
      className={cn(
        "mx-auto grid max-w-[75rem] gap-14 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-24 xl:px-0",
        className
      )}
    >
      <Reveal variant="left" className="flex flex-col gap-3">
        <Eyebrow>Contact us</Eyebrow>
        <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
          {contact.phone}
        </a>
        <a href={`mailto:${contact.email}`} className={linkClass}>
          {contact.email}
        </a>
        <a href={contact.mapUrl} target="_blank" rel="noreferrer" className={linkClass}>
          {contact.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </a>
        <Squiggle className="mt-3" />
      </Reveal>

      <Reveal as="form" delay={120} onSubmit={handleSubmit} className="flex flex-col gap-4">
        {fields.map((field) => (
          <div key={field.name}>
            <Label htmlFor={`${id}-${field.name}`} className="sr-only">
              {field.placeholder}
            </Label>
            <Input
              id={`${id}-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.name !== "subject"}
              placeholder={field.placeholder}
              className={fieldClassName}
            />
          </div>
        ))}
        <div>
          <Label htmlFor={`${id}-message`} className="sr-only">
            Message
          </Label>
          <Textarea
            id={`${id}-message`}
            name="message"
            required
            placeholder="Message"
            className={cn(fieldClassName, textareaClassName)}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-end gap-4">
          {status === "done" && (
            <p role="status" className="flex animate-sicily-rise items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon className="size-4 text-primary" /> Thank you, we&apos;ll be in touch.
            </p>
          )}
          <SicilyButton type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending" : "Send message"}
          </SicilyButton>
        </div>
      </Reveal>
    </section>
  )
}
