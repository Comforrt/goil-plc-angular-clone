# GOIL PLC — Home Page Clone (Angular + Bootstrap)

A single-page recreation of the GOIL PLC homepage (https://goil.com.gh/), built with **Angular** and **Bootstrap 5** only (no other UI libraries).

## Structure

The page is broken into one component per section, all rendered from `AppComponent`:

- `navbar` — top utility bar (Individual/Corporate toggle, socials) + main responsive Bootstrap navbar with dropdown mega-menu
- `hero-carousel` — Bootstrap carousel with the rotating hero banners
- `who-we-are` — company intro + embedded video
- `services` — Aviation / Bunkering / GOCard / Lube Bay service cards
- `lubricants` — grid of lubricant products
- `testimonials` — Bootstrap carousel of customer quotes
- `news` — latest news cards + newsletter signup form
- `footer` — sitemap columns, contact details, social links

## Run it

```bash
npm install
npm start
```

Then open http://localhost:4200

## Build

```bash
npm run build
```

Output goes to `dist/goil-plc-clone`.

## Notes

- Bootstrap CSS/JS and Bootstrap Icons are pulled in via `angular.json` (`node_modules`), so no CDN is required once installed.
- Images are referenced directly from `goil.com.gh`'s media library for a faithful visual match — swap in your own assets in `src/assets` for production use.
- All content (nav links, slides, services, products, testimonials, news) lives in each component's `.ts` file as typed arrays, so it's easy to edit or wire up to a real API/CMS later.
