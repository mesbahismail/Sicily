// Generates registry.json from the item list below and the Sicily tokens in
// src/app/globals.css, so the theme you see locally is what the registry
// ships. Run with `npm run registry:json` (also part of `npm run build`).
import { readFileSync, writeFileSync } from "node:fs"

const REPO = "mesbahismail/Sicily"
const base = `${REPO}/sicily-base`
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8")

/** Reads the custom properties declared inside `selector { … }`. */
function readVars(selector) {
  const start = css.indexOf(`${selector} {`)
  const body = css.slice(start, css.indexOf("\n}", start))
  return Object.fromEntries(
    [...body.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()])
  )
}

/** Turns a flat CSS block (`selector { prop: value; }`) into an object. */
function readBlock(header) {
  const start = css.indexOf(`${header} {`)
  if (start === -1) throw new Error(`Missing ${header} in globals.css`)
  let depth = 0
  let i = css.indexOf("{", start)
  const open = i
  for (; i < css.length; i++) {
    if (css[i] === "{") depth++
    if (css[i] === "}" && --depth === 0) break
  }
  return parse(css.slice(open + 1, i))
}

function parse(source) {
  const out = {}
  let i = 0
  while (i < source.length) {
    const brace = source.indexOf("{", i)
    const semi = source.indexOf(";", i)
    if (semi !== -1 && (brace === -1 || semi < brace)) {
      const decl = source.slice(i, semi).replace(/\/\*[\s\S]*?\*\//g, "").trim()
      if (decl) {
        const colon = decl.indexOf(":")
        out[decl.slice(0, colon).trim()] = decl.slice(colon + 1).trim().replace(/\s+/g, " ")
      }
      i = semi + 1
      continue
    }
    if (brace === -1) break
    const key = source.slice(i, brace).replace(/\/\*[\s\S]*?\*\//g, "").trim().replace(/\s+/g, " ")
    let depth = 0
    let j = brace
    for (; j < source.length; j++) {
      if (source[j] === "{") depth++
      if (source[j] === "}" && --depth === 0) break
    }
    out[key] = parse(source.slice(brace + 1, j))
    i = j + 1
  }
  return out
}

const theme = readVars("@theme inline")
const light = readVars(":root")
const dark = readVars(".dark")

const pick = (obj, keys) => Object.fromEntries(keys.map((k) => [k, obj[k]]))
const sicilyThemeKeys = Object.keys(theme).filter(
  (k) =>
    k.startsWith("animate-sicily") ||
    ["ease-sicily", "font-label", "color-ink", "color-ink-foreground", "color-copper-from", "color-copper-to"].includes(k)
)
const sicilyLightKeys = ["ink", "ink-foreground", "copper-from", "copper-to", "sicily-gutter"]

const keyframes = Object.fromEntries(
  [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => [`@keyframes ${m[1]}`, readBlock(`@keyframes ${m[1]}`)])
)
const utilities = Object.fromEntries(
  [...css.matchAll(/@utility ([\w-]+)/g)].map((m) => [`@utility ${m[1]}`, readBlock(`@utility ${m[1]}`)])
)
const revealCss = {
  "@media (scripting: enabled)": {
    ...readBlock("@media (scripting: enabled)"),
    '[data-reveal="hidden"] [data-squiggle] path, [data-squiggle][data-reveal="hidden"] path': {
      "stroke-dashoffset": "60",
    },
  },
  "[data-reveal]": readBlock("[data-reveal]"),
  '[data-reveal-variant="image"]': readBlock('[data-reveal-variant="image"]'),
  '[data-reveal-variant="image"] img': readBlock('[data-reveal-variant="image"] img'),
  "[data-squiggle] path": readBlock("[data-squiggle] path"),
  "@supports (animation-timeline: view())": readBlock("@supports (animation-timeline: view())"),
  "@media (prefers-reduced-motion: reduce)": readBlock("@media (prefers-reduced-motion: reduce)"),
}

const sicilyBase = {
  name: "sicily-base",
  type: "registry:lib",
  title: "Sicily base",
  description:
    "Shared Sicily pieces every block uses: site content, logo, copper button, scroll reveal, headings, slider hook, plus the copper/ink tokens, utilities and animations.",
  dependencies: ["lucide-react", "class-variance-authority"],
  registryDependencies: ["utils"],
  files: [
    "site-config.ts",
    "logo.tsx",
    "sicily-button.tsx",
    "reveal.tsx",
    "section-heading.tsx",
    "menu-item.tsx",
    "field-styles.ts",
    "use-slider.tsx",
    "social-icons.tsx",
    "theme-toggle.tsx",
  ].map((f) => ({ path: `src/components/sicily/${f}`, type: "registry:component" })),
  cssVars: {
    theme: pick(theme, sicilyThemeKeys),
    light: pick(light, sicilyLightKeys),
    dark: pick(dark, ["ink", "ink-foreground"]),
  },
  css: { ...utilities, ...revealCss, ...keyframes },
  docs: "Images: copy public/sicily/ from the Sicily repo, or point site-config.ts at your own photos.",
  categories: ["sicily"],
}

const comp = (...names) =>
  names.map((n) => ({ path: `src/components/sicily/${n}.tsx`, type: "registry:component" }))

const blocks = [
  {
    name: "header",
    title: "Header",
    description: "Sticky header with active-page dot, copper Book a table button, a transparent variant for photo heroes and a full-screen mobile menu.",
    registryDependencies: ["sheet"],
    files: comp("site-header"),
    categories: ["navigation"],
  },
  {
    name: "footer",
    title: "Footer",
    description: "Dark street map with an address pin and zoom, opening hours, weekly newsletter, link columns, social icons, theme switch and the large wordmark.",
    registryDependencies: ["input", "label"],
    files: comp("map-band", "opening-hours", "newsletter", "site-footer"),
    categories: ["footer"],
  },
  {
    name: "hero",
    title: "Hero slider",
    description: "Full-screen cross-fading photo slider with slow zoom, staggered quote, Discover cue, counter, arrows, swipe and autoplay progress.",
    files: comp("hero"),
    categories: ["hero"],
  },
  {
    name: "intro",
    title: "Intro with collage",
    description: "Eyebrow, heading, copy and button beside two overlapping photos that wipe in. Used for “The taste comes first” and “The idea behind”.",
    files: comp("intro"),
    categories: ["content"],
  },
  {
    name: "quote-band",
    title: "Quote band",
    description: "Copper band with a framed chef portrait and a large pull quote.",
    files: comp("quote-band"),
    categories: ["testimonial"],
  },
  {
    name: "todays-menu",
    title: "Today's menu",
    description: "Chef photo collage beside three dishes of the day.",
    files: comp("todays-menu"),
    categories: ["menu"],
  },
  {
    name: "features",
    title: "Features",
    description: "High Quality, Royal Taste and Quick Service on a muted band.",
    files: comp("features"),
    categories: ["features"],
  },
  {
    name: "page-hero",
    title: "Page hero",
    description: "Dark photo banner with eyebrow and heading for inner pages.",
    files: comp("page-hero"),
    categories: ["hero"],
  },
  {
    name: "menu",
    title: "Menu",
    description: "Full restaurant menu: centred course headings and two columns of dishes and prices.",
    files: comp("menu-list"),
    categories: ["menu"],
  },
  {
    name: "chefs",
    title: "Chefs",
    description: "“Meet the talent behind the taste”: chef portraits with names and roles.",
    files: comp("chefs"),
    categories: ["team"],
  },
  {
    name: "reservation",
    title: "Reservation form",
    description: "Book-a-table form with name, phone, email, date, category, seats and time, plus a confirmation state.",
    registryDependencies: ["input", "label", "select"],
    files: comp("reservation-form"),
    categories: ["form"],
  },
  {
    name: "gallery",
    title: "Gallery",
    description: "Full-screen photo gallery with the boxed ← 1/6 → control.",
    files: comp("gallery"),
    categories: ["gallery"],
  },
  {
    name: "blog",
    title: "Blog",
    description: "Post grid with a sidebar: live search, category filter, archives and tags.",
    registryDependencies: ["input", "label"],
    files: comp("blog"),
    categories: ["blog"],
  },
  {
    name: "post",
    title: "Blog post",
    description: "Article with photo header, overlapping card, stats, author, likes and a dark comments panel with Load more.",
    files: comp("post"),
    categories: ["blog"],
  },
  {
    name: "contact",
    title: "Contact",
    description: "Contact details beside a name, email, subject and message form.",
    registryDependencies: ["input", "label", "textarea"],
    files: comp("contact"),
    categories: ["contact", "form"],
  },
  {
    name: "not-found",
    title: "404",
    description: "“Oh no… sounds like there's too much salt in this dish!” error page hero.",
    files: comp("not-found-hero"),
    categories: ["error"],
  },
].map((block) => ({
  type: "registry:block",
  ...block,
  dependencies: ["lucide-react"],
  registryDependencies: [base, ...(block.registryDependencies ?? [])],
}))

const pages = ["page.tsx", "not-found.tsx", "menu/page.tsx", "about/page.tsx", "book/page.tsx", "gallery/page.tsx", "blog/page.tsx", "blog/[slug]/page.tsx", "contact/page.tsx"]

const template = {
  name: "template",
  type: "registry:block",
  title: "Sicily template",
  description:
    "The complete Sicily restaurant site: home, menu, about, book a table, gallery, blog, blog post, contact and 404 pages, with every Sicily block.",
  dependencies: ["lucide-react"],
  registryDependencies: [base, `${REPO}/theme`, ...blocks.map((b) => `${REPO}/${b.name}`)],
  files: pages.map((p) => ({ path: `src/app/${p}`, type: "registry:page", target: `app/${p}` })),
  docs: "Add className=\"dark\" support with <ThemeScript /> from components/sicily/theme-toggle in your root layout, and copy public/sicily/ for the demo photos.",
  categories: ["template", "restaurant"],
}

const themeItem = {
  name: "theme",
  type: "registry:theme",
  title: "Sicily theme",
  description: "Warm off-white and charcoal surfaces with a copper accent, in light and dark variants, with Libre Caslon Text as the body serif.",
  cssVars: {
    theme: {
      ...pick(theme, ["font-sans", "font-serif", "font-heading"]),
      ...pick(theme, sicilyThemeKeys),
    },
    light: Object.fromEntries(Object.entries(light).filter(([k]) => k !== "sicily-gutter")),
    dark,
  },
  categories: ["theme"],
}

const fonts = [
  {
    name: "font-caslon",
    type: "registry:font",
    title: "Libre Caslon Text",
    description: "Libre Caslon Text, Sicily's serif for headings, as --font-caslon.",
    font: {
      family: "'Libre Caslon Text', serif",
      provider: "google",
      import: "Libre_Caslon_Text",
      variable: "--font-caslon",
      weight: ["400", "700"],
      subsets: ["latin"],
      dependency: "@fontsource/libre-caslon-text",
    },
  },
  {
    name: "font-montserrat",
    type: "registry:font",
    title: "Montserrat",
    description: "Montserrat, Sicily's sans-serif for body copy, as --font-montserrat.",
    font: {
      family: "'Montserrat Variable', sans-serif",
      provider: "google",
      import: "Montserrat",
      variable: "--font-montserrat",
      subsets: ["latin"],
      dependency: "@fontsource-variable/montserrat",
    },
  },
  {
    name: "font-oswald",
    type: "registry:font",
    title: "Oswald",
    description: "Oswald, Sicily's condensed capitals for labels and navigation, as --font-oswald.",
    font: {
      family: "'Oswald Variable', sans-serif",
      provider: "google",
      import: "Oswald",
      variable: "--font-oswald",
      subsets: ["latin"],
      dependency: "@fontsource-variable/oswald",
    },
  },
]

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "sicily",
  homepage: `https://github.com/${REPO}`,
  items: [template, themeItem, ...fonts, sicilyBase, ...blocks],
}

writeFileSync(new URL("../registry.json", import.meta.url), JSON.stringify(registry, null, 2) + "\n")
console.log(`registry.json: ${registry.items.length} items`)
