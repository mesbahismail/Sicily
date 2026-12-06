import { NavigationIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { img, siteConfig } from "@/components/sicily/site-config"

/**
 * The dark road map above the footer, with an animated distance pin linking
 * to your map provider. Swap `image` for a screenshot of your own area, or
 * replace the <img> with an embedded map.
 */
export function MapBand({
  image = img("map.jpg"),
  href = siteConfig.contact.mapUrl,
  distance = siteConfig.contact.distance,
  className,
}: {
  image?: string
  href?: string
  distance?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative h-64 overflow-hidden bg-ink sm:h-80 lg:h-[22rem]",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open the map, ${distance} away`}
        className="absolute top-[40%] left-1/2 -translate-x-1/2 outline-none"
      >
        <span className="relative block animate-sicily-bob">
          <span className="absolute -bottom-1 -left-1 size-3 animate-sicily-pulse rounded-full bg-white/60" />
          <span className="relative flex items-center gap-1.5 bg-white px-3 py-2 font-label text-[0.65rem] font-semibold tracking-[0.15em] text-[#2b2b2d] uppercase shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] transition-colors hover:bg-white/90">
            <NavigationIcon className="size-3 -rotate-45" strokeWidth={2} />
            {distance}
          </span>
          {/* speech-bubble tail */}
          <span className="absolute -bottom-2 left-0 size-0 border-t-[9px] border-r-[9px] border-t-white border-r-transparent" />
        </span>
      </a>
    </div>
  )
}
