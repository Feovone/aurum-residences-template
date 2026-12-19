# Aurum Residences

A portfolio template of a pre-construction condo concierge website built with Nuxt 4, GSAP and Lenis. The brand, projects, people, prices and contacts are fictional, and the photos are stock images.

## Run locally

Nuxt 4.7 needs Node `^22.21`, `^24.11` or `>=26`. The local setup uses Node 25 (`.nvmrc`), which works but prints a warning.

```bash
npm install
npm run dev
```

Static build:

```bash
npm run generate
npx serve .output/public
```

## Deploy to GitLab Pages

`.gitlab-ci.yml` holds one `pages` job that runs on the default branch:

1. `npm ci`
2. takes the path part of `$CI_PAGES_URL` (`/` for a unique domain, `/<project>/` otherwise) as `NUXT_APP_BASE_URL`, and the full URL as `NUXT_PUBLIC_SITE_URL` (used for canonical and Open Graph links)
3. `nuxt generate`, then publishes `.output/public` as `dist`

Every asset path from the content JSON (`/images`, `/video`, `/og`) and every CSS background goes through one helper (`shared/utils/asset-path.ts`), so the site works under a sub-path and at a domain root.

The forms have no backend on static hosting. When the API cannot be reached, they show a "demo, nothing was sent" success message.

## Credits

Photo and video credits are in [PHOTO-CREDITS.md](PHOTO-CREDITS.md).
