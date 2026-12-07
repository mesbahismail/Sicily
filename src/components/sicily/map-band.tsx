"use client"

import * as React from "react"
import { MapPinIcon, MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/components/sicily/site-config"

const TILE = 256
const COLS = 11
const ROWS = 3
const MIN_ZOOM = 10
const MAX_ZOOM = 16

type TileUrl = (z: number, x: number, y: number) => string

const esri = (layer: string): TileUrl => (z, x, y) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${layer}/MapServer/tile/${z}/${y}/${x}`

/** Esri Dark Gray Canvas: keyless dark basemap plus its street-name layer. */
const darkBase = esri("World_Dark_Gray_Base")
const darkLabels = esri("World_Dark_Gray_Reference")

/** Web Mercator: fractional tile position of a coordinate at zoom `z`. */
function toTile(lat: number, lng: number, z: number) {
  const n = 2 ** z
  const rad = (lat * Math.PI) / 180
  return {
    x: ((lng + 180) / 360) * n,
    y: ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n,
  }
}

/**
 * The dark street map above the footer: real map tiles centred on
 * `coordinates`, an animated pin with the distance and address that links to
 * your map provider, and zoom buttons in the bottom-left corner. No map
 * library or API key. Swap `tiles` (and `attribution`) for any XYZ provider,
 * e.g. Stadia or MapTiler.
 */
export function MapBand({
  coordinates = siteConfig.contact.coordinates,
  zoom: initialZoom = 14,
  href = siteConfig.contact.mapUrl,
  distance = siteConfig.contact.distance,
  address = siteConfig.contact.address,
  tiles = [darkBase, darkLabels],
  attribution = "Esri, HERE, Garmin, © OpenStreetMap contributors",
  className,
}: {
  coordinates?: { lat: number; lng: number }
  zoom?: number
  href?: string
  distance?: string
  /** Address lines shown in the pin. */
  address?: string[]
  /** Tile layers drawn bottom to top; pass your own provider's URLs here. */
  tiles?: TileUrl[]
  attribution?: string
  className?: string
}) {
  const [zoom, setZoom] = React.useState(initialZoom)
  const pos = toTile(coordinates.lat, coordinates.lng, zoom)
  const x0 = Math.floor(pos.x)
  const y0 = Math.floor(pos.y)
  const firstCol = x0 - Math.floor(COLS / 2)
  const firstRow = y0 - Math.floor(ROWS / 2)
  // Offset the tile grid so the coordinate lands in the band's centre.
  const left = (firstCol - pos.x) * TILE
  const top = (firstRow - pos.y) * TILE

  return (
    <div
      className={cn(
        "relative h-64 overflow-hidden bg-[#141414] sm:h-80 lg:h-[22rem]",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute grid brightness-[0.55] contrast-[1.15] saturate-0"
        style={{
          left: `calc(50% + ${left}px)`,
          top: `calc(50% + ${top}px)`,
          gridTemplateColumns: `repeat(${COLS}, ${TILE}px)`,
          gridAutoRows: `${TILE}px`,
        }}
      >
        {Array.from({ length: ROWS * COLS }, (_, i) => {
          const x = firstCol + (i % COLS)
          const y = firstRow + Math.floor(i / COLS)
          return (
            <div key={`${zoom}-${x}-${y}`} className="relative animate-sicily-fade">
              {tiles.map((url, layer) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={layer}
                  src={url(zoom, x, y)}
                  alt=""
                  width={TILE}
                  height={TILE}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 size-full select-none"
                />
              ))}
            </div>
          )
        })}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/10 to-ink" />
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open the map: ${address.join(", ")}, ${distance} away`}
        className="absolute top-1/2 left-1/2 -translate-y-[calc(100%+0.5rem)] outline-none"
      >
        <span className="relative block animate-sicily-bob">
          <span className="absolute -bottom-1 -left-1 size-3 animate-sicily-pulse rounded-full bg-white/60" />
          <span className="relative flex flex-col gap-1 bg-white px-3.5 py-2.5 text-[#2b2b2d] shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] transition-colors hover:bg-white/90">
            <span className="flex items-center gap-1.5 font-label text-[0.65rem] font-semibold tracking-[0.15em] uppercase">
              <MapPinIcon className="size-3.5" strokeWidth={1.75} />
              {distance} to find us
            </span>
            <span className="text-[0.72rem] leading-snug whitespace-nowrap text-[#2b2b2d]/75">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </span>
          {/* speech-bubble tail */}
          <span className="absolute -bottom-2 left-0 size-0 border-t-[9px] border-r-[9px] border-t-white border-r-transparent" />
        </span>
      </a>
      <div className="absolute bottom-4 left-(--sicily-gutter) flex flex-col">
        {[
          { label: "Zoom in", icon: PlusIcon, delta: 1, disabled: zoom >= MAX_ZOOM },
          { label: "Zoom out", icon: MinusIcon, delta: -1, disabled: zoom <= MIN_ZOOM },
        ].map(({ label, icon: Icon, delta, disabled }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z + delta)))}
            className="-mt-px flex size-9 items-center justify-center border border-white/25 bg-ink/80 text-white/85 backdrop-blur-sm transition-colors outline-none first:mt-0 hover:bg-ink hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-35"
          >
            <Icon className="size-4" strokeWidth={1.5} />
          </button>
        ))}
      </div>
      <p className="absolute right-2 bottom-1.5 font-label text-[0.6rem] tracking-wide text-white/40">
        {attribution}
      </p>
    </div>
  )
}
