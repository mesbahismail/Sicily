# Sicily

A free, open-source restaurant website template for **shadcn/ui**, built with Next.js, Tailwind CSS v4 and TypeScript. It ships as a [shadcn registry](https://ui.shadcn.com/docs/registry) served straight from this GitHub repo, so you can install the whole site or individual blocks with the shadcn CLI.

**Blocks catalogue:** run the site and open `/blocks`.

- Pages: home, our menu, about us, book a table, gallery, blog, blog post, contact and a 404
- Copper-and-charcoal design in **light and dark** variants, with a theme switch in the footer
- Fully responsive, with a full-screen mobile menu
- Smooth motion: cross-fading hero slider with slow zoom, image wipe-ins, scroll reveals, a self-drawing divider, an animated map pin, button shine and hover states. All of it respects `prefers-reduced-motion`
- Accessible: keyboard and swipe slider controls, labelled forms, live regions for slide changes and form results
- Every text, menu item, chef, post and image lives in one file, `src/components/sicily/site-config.ts`
- Built on shadcn components (Button styles, Input, Label, Select, Sheet, Textarea) and semantic theme tokens

## Install with the shadcn CLI

The registry is read directly from this repository's `registry.json`, so no extra setup is needed.

Everything (all pages and blocks plus the theme and fonts):

```bash
npx shadcn@latest add mesbahismail/Sicily/template mesbahismail/Sicily/font-caslon mesbahismail/Sicily/font-oswald
```

Or pick individual blocks:

```bash
npx shadcn@latest add mesbahismail/Sicily/hero mesbahismail/Sicily/menu mesbahismail/Sicily/reservation
```

Pin a version with `#<branch-or-tag>`, e.g. `mesbahismail/Sicily/hero#main`.

For dark mode, render `<ThemeScript />` (from `components/sicily/theme-toggle`) inside `<head>` in your root layout; it applies the saved theme before first paint. The footer includes the `<ThemeToggle />` switch.

### Available items

| Item | Type | Description |
| --- | --- | --- |
| `template` | block | Every block plus `/`, `/menu`, `/about`, `/book`, `/gallery`, `/blog`, `/blog/[slug]`, `/contact` and the 404 page |
| `theme` | theme | Sicily colours (light and dark), copper gradient, ink band, radius and animations |
| `font-caslon` | font | Libre Caslon Text, the serif for headings and body (`--font-caslon`) |
| `font-oswald` | font | Oswald, the condensed capitals for labels and navigation (`--font-oswald`) |
| `sicily-base` | lib | Shared pieces every block installs: site content, logo, copper button, reveal, headings, slider hook, tokens and keyframes |
| `header` | block | Sticky header, active-page dot, transparent variant, mobile sheet menu |
| `footer` | block | Map with animated pin, newsletter, link columns, social icons, theme switch, wordmark |
| `hero` | block | Full-screen cross-fading slider with autoplay progress, arrows, swipe and keyboard |
| `intro` | block | Heading and copy beside an overlapping two-photo collage |
| `quote-band` | block | Copper band with a framed portrait and pull quote |
| `todays-menu` | block | Chef collage beside the dishes of the day |
| `features` | block | High Quality / Royal Taste / Quick Service |
| `page-hero` | block | Dark photo banner for inner pages |
| `menu` | block | Full menu by course, in two columns |
| `chefs` | block | Chef portraits with names and roles |
| `reservation` | block | Book-a-table form with selects and a confirmation state |
| `gallery` | block | Full-screen gallery with the boxed `← 1/6 →` control |
| `blog` | block | Post grid with live search, category filter, archives and tags |
| `post` | block | Article layout with likes, author and a comments panel |
| `contact` | block | Contact details beside a message form |
| `not-found` | block | The "too much salt in this dish" 404 hero |

## Customise

**Content.** Edit `src/components/sicily/site-config.ts`: restaurant name, navigation, phone, email, address, map link, menu courses and prices, chefs, hero slides, gallery photos, blog posts and comments. Every block reads its defaults from there, and every block also takes props, so you can override content per page:

```tsx
<Intro
  eyebrow="Our story"
  title="Three generations of Sicilian cooking"
  images={{ main: "/photos/kitchen.jpg", inset: "/photos/pasta.jpg" }}
/>
```

**Colours.** The theme tokens are at the top of `src/app/globals.css`. The copper gradient comes from `--copper-from` and `--copper-to`, the always-dark map and footer from `--ink`, and the usual shadcn tokens (`--background`, `--primary`, …) cover the rest. Both the light (`:root`) and dark (`.dark`) variants are there.

**Fonts.** `src/app/layout.tsx` loads Libre Caslon Text and Oswald with `next/font`. Swap them there; the CSS only refers to `--font-caslon` and `--font-oswald`.

**Images.** The demo photos live in `public/sicily/`. Replace them with your own (same names), or point `site-config.ts` at new files. Larger, sharper photos are recommended for production; the hero, gallery and page banners are full-width.

**Forms.** `ReservationForm`, `Contact` and `Newsletter` collect their fields and show a success state. Pass `onReserve`, `onSend` or `onSubscribe` to send the data to your backend, email service or mailing list.

**Motion.** Wrap anything in `<Reveal>` (variants `up`, `fade`, `left`, `right`, `image`, plus a `delay`) to animate it in on scroll. Timings and easing are the `--animate-sicily-*` and `--ease-sicily` tokens in `globals.css`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The block catalogue is at `/blocks`.

## Registry development

Block sources live in `src/components/sicily/`. `registry.json` is generated by `scripts/build-registry.mjs`, which also copies the Sicily tokens, utilities and keyframes from `globals.css` into the registry so installed blocks look the same as this site:

```bash
npm run registry:build   # writes registry.json and builds public/r/*.json
```

`npm run build` runs this before `next build`. Commit `registry.json` after changing blocks: the shadcn CLI installs from the copy on GitHub. If you deploy the site, the same items are also served at `/r/<item>.json`.

## License

[MIT](LICENSE). Free for personal and commercial use. Designed with care by Ismail Mesbah.
