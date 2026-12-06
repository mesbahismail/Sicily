import { cn } from "@/lib/utils"
import type { MenuItem as MenuItemType } from "@/components/sicily/site-config"

/** One dish: serif name and price on a line, small capitals underneath. */
export function MenuItem({
  item,
  divided = false,
  className,
}: {
  item: MenuItemType
  /** Draw a hairline under the item, as in "Today's menu". */
  divided?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "group/item flex flex-col gap-1.5 py-3.5",
        divided && "border-b border-border last:border-b-0",
        className
      )}
    >
      <div className="flex items-baseline gap-4">
        <h3 className="font-serif text-[1.05rem] leading-snug transition-colors duration-300 group-hover/item:text-primary">
          {item.name}
        </h3>
        <span
          aria-hidden="true"
          className="mb-1 h-px flex-1 origin-left scale-x-0 bg-border transition-transform duration-500 ease-(--ease-sicily) group-hover/item:scale-x-100"
        />
        <span className="ml-auto font-serif text-[1.05rem] tabular-nums">
          {item.price}
        </span>
      </div>
      <p className="max-w-[85%] font-label text-[0.58rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {item.description}
      </p>
    </div>
  )
}
