# Sicily: an elegant restaurant website template

<!-- mesbah-lab-credit -->
> **A Mesbah Lab freebie.** Designed and coded by us at [Mesbah Lab](https://mesbahlab.net).
>
> **More freebies:** [mesbahlab.net](https://mesbahlab.net)
>
> **Follow us:** [Instagram](https://www.instagram.com/themesbahlab/) · [X](https://x.com/mesbahlab) · [Facebook](https://www.facebook.com/profile.php?id=1421874334341579) · [Pinterest](https://www.pinterest.com/mesbahlab/) · [YouTube](https://www.youtube.com/channel/UCyPo3LFW1Xv8DkcEnRdB7Ug) · [Behance](https://www.behance.net/mesbahismail) · [GitHub](https://github.com/mesbahismail)
>
> **Enjoying this freebie?** [Support us with a donation on PayPal](https://paypal.me/mesbahlab). Your tip keeps designs free for everyone.
<!-- /mesbah-lab-credit -->

Sicily is a free, open-source restaurant website template for **shadcn/ui**, built with Next.js, Tailwind CSS v4 and TypeScript. Candlelit photography, Libre Caslon headlines and a copper-and-charcoal palette give it the feel of a fine Italian dining room. It ships as a [shadcn registry](https://ui.shadcn.com/docs/registry) served straight from this GitHub repo, so you can install the whole site or individual blocks with the shadcn CLI.

| | |
| --- | --- |
| **Get it** | [mesbahlab.net](https://mesbahlab.net) |
| **Source** | [github.com/mesbahismail/Sicily](https://github.com/mesbahismail/Sicily) |
| **Issues** | [github.com/mesbahismail/Sicily/issues](https://github.com/mesbahismail/Sicily/issues) |
| **Blocks catalogue** | run the site and open `/blocks` |
| **License** | [MIT](LICENSE) (code) · [photo credits](public/IMAGE-CREDITS.md) |

![Sicily home page on desktop](docs/screenshots/desktop-splash.png)

<p align="center">
  <img src="docs/screenshots/mobile-splash.png" alt="Sicily home page on a phone" width="280" />
</p>

More screenshots, including full-length home pages for desktop and mobile, are in [`docs/screenshots/`](docs/screenshots).

- Pages: home, our menu, about us, book a table, gallery, blog, blog post, contact and a 404
- Copper-and-charcoal design in **light and dark** variants, with a floating theme switch (hidden over the home splash) and one in the footer
- Italian menu of 50 dishes in five courses, each beside a two-photo collage, with the left and right columns kept on the same rows
- Dark street map with address pin and zoom buttons, plus an opening-hours strip that highlights today
- Fully responsive, with a full-screen mobile menu
- Smooth motion: cross-fading hero slider with slow zoom and a one-gesture glide to the content, image wipe-ins, scroll reveals, a self-drawing divider, an animated map pin, button shine and hover states. All of it respects `prefers-reduced-motion`
- Accessible: keyboard and swipe slider controls, labelled forms, live regions for slide changes and form results
- Every text, menu item, chef, post and image lives in one file, `src/components/sicily/site-config.ts`
- Built on shadcn components (Button styles, Input, Label, Select, Sheet, Textarea) and semantic theme tokens

## Install with the shadcn CLI

The registry is read directly from this repository's `registry.json`, so no extra setup is needed.

Everything (all pages and blocks plus the theme and fonts):

```bash
npx shadcn@latest add mesbahismail/Sicily/template mesbahismail/Sicily/font-caslon mesbahismail/Sicily/font-montserrat mesbahismail/Sicily/font-oswald
```

Or pick individual blocks:

```bash
npx shadcn@latest add mesbahismail/Sicily/hero mesbahismail/Sicily/menu mesbahismail/Sicily/reservation
```

Pin a version with `#<branch-or-tag>`, e.g. `mesbahismail/Sicily/hero#main`.

For dark mode, render `<ThemeScript />` (from `components/sicily/theme-toggle`) inside `<head>` in your root layout; it applies the saved theme before first paint. The footer includes the `<ThemeToggle />` switch, and `<FloatingThemeToggle />` (rendered once in the root layout) pins a square switch to the bottom-right corner. It hides while any section marked `data-splash`, such as the home hero, fills the screen.

### Available items

| Item | Type | Description |
| --- | --- | --- |
| `template` | block | Every block plus `/`, `/menu`, `/about`, `/book`, `/gallery`, `/blog`, `/blog/[slug]`, `/contact` and the 404 page |
| `theme` | theme | Sicily colours (light and dark), copper gradient, ink band, radius and animations |
| `font-caslon` | font | Libre Caslon Text, the serif for headings (`--font-caslon`) |
| `font-montserrat` | font | Montserrat, the sans-serif for body copy (`--font-montserrat`) |
| `font-oswald` | font | Oswald, the condensed capitals for labels and navigation (`--font-oswald`) |
| `sicily-base` | lib | Shared pieces every block installs: site content, logo, copper button, reveal, headings, slider hook, tokens and keyframes |
| `header` | block | Fixed header, active-page dot, transparent variant over heroes, full-screen mobile menu |
| `footer` | block | Dark street map with address pin and zoom, opening hours, newsletter, link columns, social icons, theme switch, wordmark |
| `hero` | block | Full-screen cross-fading slider with autoplay progress, arrows, swipe and keyboard |
| `intro` | block | Heading and copy beside an overlapping two-photo collage |
| `quote-band` | block | Copper band with a framed portrait and pull quote |
| `todays-menu` | block | Chef collage beside the dishes of the day |
| `features` | block | High Quality / Royal Taste / Quick Service |
| `page-hero` | block | Photo banner for inner pages with a soft dark gradient |
| `menu` | block | Full menu by course: a two-photo collage beside the dishes, with longer courses continuing under the photos on the same rows |
| `chefs` | block | Team photos with names and roles |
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

**Fonts.** `src/app/layout.tsx` loads Libre Caslon Text, Montserrat and Oswald with `next/font`. Swap them there; the CSS only refers to `--font-caslon`, `--font-montserrat` and `--font-oswald`.

**Images.** The demo photos live in `public/sicily/` as compressed WebP; their sources are listed in [`public/IMAGE-CREDITS.md`](public/IMAGE-CREDITS.md). Replace them with your own (same names), or point `site-config.ts` at new files. Larger, sharper photos are recommended for production; the hero, gallery and page banners are full-width.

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

## Demo content and photography

Sicily, its team, menu, blog posts and quotes are fictional examples. The photographs are from [Unsplash](https://unsplash.com) (used under the [Unsplash License](https://unsplash.com/license)) plus one image supplied by Mesbah Lab; every file is credited in [`public/IMAGE-CREDITS.md`](public/IMAGE-CREDITS.md). Replace them with your own restaurant's photography before launch.

Forms are previews: they validate and show a confirmation, but nothing is stored or sent until you pass `onReserve`, `onSend` or `onSubscribe`.

## License

The code is released under the [MIT License](LICENSE): free for personal and commercial projects, including client work. Keep the copyright notice in copies of the source. The photographs keep their own licence (see above).

Designed and built by [Mesbah Lab](https://mesbahlab.net) · [GitHub](https://github.com/mesbahismail/Sicily)
