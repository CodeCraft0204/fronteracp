# Frontera Capital Partners — website rebuild

A modern, light, editorial rebuild of [fronteracp.com](https://www.fronteracp.com), built with **Astro 7 + React islands + Tailwind CSS v4**. It keeps the brand (deep teal `#193b40`, sage `#b9c5c5`, the Frontera logo, Montserrat) and pairs it with Cormorant Garamond display type on warm ivory.

It includes the two changes from the client brief:

1. **Leadership page** (`/leadership`) with Michael Stone (CEO), Greg Bland (COO) and Brandon Hatmaker (CMCO), plus photos and bios. Michael Stone's photo is **no longer on the home page**. Home now links to leadership with names only.
2. **Wayforest Industrial Park** added as the featured *latest project*: on Home, at the top of Portfolio, with its own page (`/portfolio/wayforest-industrial-park`) and in the Contact page leasing info.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site → dist/
npm run preview
```

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero slideshow, track record counters, featured Wayforest, Acquire/Build/Manage, portfolio picks, leadership (text only), partners |
| `/about` | Story, core values, animated I-10 / I-35 corridor map, partners |
| `/leadership` | **New**: three leaders with portraits and bios, core values |
| `/portfolio` | Featured project + filterable grid (Industrial / Residential / Retail) |
| `/portfolio/[slug]` | Per-project pages: specs, features, lightbox gallery, next project |
| `/services` | Seven services with a sticky image that changes as you scroll, track record, platform |
| `/contact` | Contact details + validated inquiry form |

## Editing content

All copy and data live in `src/data/`. There's no need to touch the components.

- `src/data/site.ts`: company info, nav, stats, values, services, partners
- `src/data/projects.ts`: every portfolio project (add a project = add an object + drop images in `src/assets/projects/<slug>/`)
- `src/data/leadership.ts`: leaders, titles, bios, headshots

Images in `src/assets/` are automatically resized and converted to WebP at build time.

## ⚠️ Needed from the client before launch

- [ ] **Headshots for Greg Bland and Brandon Hatmaker.** Until then a monogram placeholder is shown. Add the files to `src/assets/leadership/` and set `photo` in `leadership.ts`.
- [ ] **Approved bios for all three leaders.** The current bios are drafts written from public information about the firm.
- [ ] **What "CMCO" stands for**, so the full title can be shown.
- [ ] Confirm details that were inferred: Hollister's city (Houston), Saltillo's location (Saltillo, Coahuila), Round Mountain's status label.
- [ ] Wayforest copy is based on wayforestindustrial.com. Confirm acreage/total SF if they want them shown.
- [ ] Services descriptions and the "full-service platform" copy are new (the old site only had headings or template text). Get them approved.

## Contact form

By default the form opens the visitor's email app, pre-filled to `info@fronteracp.com`. To receive submissions directly, point it at any form backend (Formspree, Basin, Netlify Forms, a serverless function):

```sh
cp .env.example .env
# PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

The form POSTs JSON: `name, email, phone, company, interest, message`.

## Deploying

The build is fully static (`dist/`), so it can go on Netlify, Vercel, Cloudflare Pages, or the client's existing host. The `site` value in `astro.config.mjs` is set to `https://www.fronteracp.com` for canonical URLs and the sitemap.

If the site moves off WordPress, add 301 redirects from the old URLs:

| Old (WordPress) | New |
| --- | --- |
| `/about-us/` | `/about` |
| `/portfolio-items/<name>/` | `/portfolio/<slug>` |
| `/services/`, `/portfolio/` | unchanged |
