/**
 * Classes that turn shadcn's Input, Textarea and SelectTrigger into Sicily's
 * flat grey fields with small condensed capitals.
 */
export const fieldClassName =
  "h-14 w-full rounded-none border border-transparent bg-input px-5 font-label text-[0.72rem] tracking-[0.16em] text-foreground uppercase shadow-none transition-[border-color,background-color] duration-300 placeholder:text-muted-foreground/80 hover:border-foreground/15 focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-0 aria-invalid:border-destructive md:text-[0.72rem] dark:bg-input dark:focus-visible:bg-background/60"

export const textareaClassName =
  "min-h-36 py-4 normal-case tracking-[0.04em] font-serif text-[0.95rem] md:text-[0.95rem] placeholder:font-label placeholder:text-[0.72rem] placeholder:tracking-[0.16em] placeholder:uppercase"

export const selectTriggerClassName =
  "h-14! w-full rounded-none border border-transparent bg-input px-5 font-label text-[0.72rem] tracking-[0.16em] uppercase shadow-none transition-[border-color,background-color] duration-300 hover:border-foreground/15 focus-visible:border-foreground/55 focus-visible:ring-0 data-[state=open]:border-foreground/55 dark:bg-input dark:hover:bg-input"
