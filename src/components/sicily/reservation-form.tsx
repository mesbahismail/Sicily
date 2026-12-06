"use client"

import * as React from "react"
import { CalendarCheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  fieldClassName,
  selectTriggerClassName,
} from "@/components/sicily/field-styles"
import { Reveal } from "@/components/sicily/reveal"
import { SicilyButton } from "@/components/sicily/sicily-button"

export type Reservation = {
  firstName: string
  lastName: string
  phone: string
  email: string
  date: string
  category: string
  seats: string
  time: string
}

const defaultCategories = [
  "Romantic dinner",
  "Family meal",
  "Business lunch",
  "Birthday",
  "Celebration",
]
const defaultSeats = Array.from({ length: 10 }, (_, i) =>
  i === 0 ? "1 seat" : `${i + 1} seats`
)
const defaultTimes = Array.from({ length: 11 }, (_, i) => {
  const minutes = 18 * 60 + i * 30
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h > 12 ? h - 12 : h}:${m === 0 ? "00" : m} PM`
})

function SelectField({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string
  name: keyof Reservation
  options: string[]
  defaultValue: string
}) {
  const id = React.useId()
  const [value, setValue] = React.useState(defaultValue)
  return (
    <div>
      <Select name={name} value={value} onValueChange={setValue}>
        <SelectTrigger
          aria-labelledby={`${id}-label ${id}-value`}
          className={selectTriggerClassName}
        >
          <span id={`${id}-label`} className="text-muted-foreground/80">
            {label}
          </span>
          <span id={`${id}-value`} className="ml-auto pr-1 text-foreground">
            <SelectValue>{value}</SelectValue>
          </span>
        </SelectTrigger>
        <SelectContent
          position="popper"
          className="rounded-none border-0 font-label text-[0.72rem] tracking-[0.14em] uppercase"
        >
          {options.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="rounded-none py-2.5 text-[0.72rem]"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function TextField({
  name,
  placeholder,
  type = "text",
  autoComplete,
  required = true,
}: {
  name: keyof Reservation
  placeholder: string
  type?: string
  autoComplete?: string
  required?: boolean
}) {
  const id = React.useId()
  return (
    <div>
      <Label htmlFor={id} className="sr-only">
        {placeholder}
      </Label>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={fieldClassName}
      />
    </div>
  )
}

/**
 * Table booking form. Wire `onReserve` to your booking backend; the form
 * collects every field and shows a confirmation afterwards.
 */
export function ReservationForm({
  categories = defaultCategories,
  seats = defaultSeats,
  times = defaultTimes,
  onReserve,
  className,
}: {
  categories?: string[]
  seats?: string[]
  times?: string[]
  onReserve?: (reservation: Reservation) => void | Promise<void>
  className?: string
}) {
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle")
  const [summary, setSummary] = React.useState<Reservation | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Reservation
    setStatus("sending")
    await onReserve?.(data)
    setSummary(data)
    setStatus("done")
  }

  if (status === "done" && summary) {
    return (
      <div
        role="status"
        className={cn(
          "mx-auto flex max-w-xl animate-sicily-rise flex-col items-center px-6 py-20 text-center",
          className
        )}
      >
        <CalendarCheckIcon className="size-8 text-primary" strokeWidth={1.25} />
        <h2 className="mt-4 font-heading text-3xl">
          See you soon, {summary.firstName}.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Your {summary.category.toLowerCase()} for {summary.seats} on{" "}
          {summary.date || "your chosen day"} at {summary.time} is requested.
          We&apos;ll confirm by phone at {summary.phone}.
        </p>
        <SicilyButton
          tone="ink"
          className="mt-8"
          onClick={() => {
            setStatus("idle")
            setSummary(null)
          }}
        >
          Book another table
        </SicilyButton>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("mx-auto max-w-[56rem] px-6 py-16 sm:py-20", className)}
    >
      <Reveal className="grid gap-x-7 gap-y-5 sm:grid-cols-2">
        <TextField name="firstName" placeholder="First name" autoComplete="given-name" />
        <TextField name="lastName" placeholder="Last name" autoComplete="family-name" />
        <TextField name="phone" placeholder="Phone number" type="tel" autoComplete="tel" />
        <SelectField
          name="category"
          label="Category"
          options={categories}
          defaultValue={categories[0]}
        />
        <SelectField name="seats" label="Seats" options={seats} defaultValue={seats[1] ?? seats[0]} />
        <SelectField
          name="time"
          label="Time"
          options={times}
          defaultValue={times[7] ?? times[0]}
        />
        <TextField name="email" placeholder="Email" type="email" autoComplete="email" />
        <TextField name="date" placeholder="Date" type="date" />
      </Reveal>
      <Reveal delay={150} className="mt-10 flex justify-center">
        <SicilyButton type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Make a reservation"}
        </SicilyButton>
      </Reveal>
    </form>
  )
}
