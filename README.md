# CloudTecHosting website

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lenis · Lucide icons

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill it in (see "Contact form" below).

## Where to change things

| I want to change…                  | Edit this                              |
| ---------------------------------- | -------------------------------------- |
| Phone, email, WhatsApp, domain     | `src/data/site.ts`                     |
| Services (names, text, icons)      | `src/data/services.ts`                 |
| Team members                       | `src/data/team.ts`                     |
| Stats numbers                      | `stats` in `src/data/site.ts`          |
| Colors, fonts, animation curves    | `@theme` block in `src/app/globals.css`|
| **Logo**                           | `src/components/brand/logo.tsx`        |
| Page copy                          | `src/app/<page>/page.tsx`              |

## Replacing the logo

All logo usage goes through `src/components/brand/logo.tsx`.
Swap the SVG in `CloudMark`, or put your file at `public/logo.svg` and render it with `next/image`.
Also replace the browser-tab icon at `src/app/icon.svg`.

## Folder structure

```
src/
  app/            routes (page.tsx per page), layout, sitemap, robots, API route
  components/
    brand/        logo
    layout/       navbar, footer, WhatsApp button
    home/         home-page-only sections (hero, status board…)
    sections/     reusable blocks (stats grid, CTA band)
    services/ team/ contact/   feature components
    ui/           small primitives (button, container, reveal, counter…)
    providers/    smooth scroll + motion config
  data/           all content (site, services, team)
  lib/            cn() helper, motion tokens
```

## Animation rules used here

- One orchestrated moment (hero headline) + restrained scroll reveals.
- Only `transform` and `opacity` are animated. Curves live in `src/lib/motion.ts`.
- `prefers-reduced-motion` is respected (CSS + Motion + Lenis).

## Contact form

`POST /api/contact` sends mail through [Resend](https://resend.com).
Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in your host's env vars.
Without a key: dev mode logs to the terminal; production shows an error with your email/WhatsApp
instead of pretending the message was sent.

## Placeholders to review before launch

- Domain: `site.url` is set to `https://www.cloudtechosting.com` (assumed `.com`) — confirm.
- Team cards use initials tiles; swap for photos in `team-card.tsx`.
- The hero "Server health" panel is illustrative, not live data.
