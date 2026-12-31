# Agent rules and project notes

## Goal

Muskaan is a frontend-only sample website for dental clinics, shown to clinic owners in Lucknow to sell them a website. React, Vite, Tailwind. English and Hindi (switch in the header). No backend. It is a separate demo from CareUHere (a general clinic) and from Rahat (orthopedic and physiotherapy): the owner wants one site per specialty.

- Live: https://aman-0402.github.io/Muskaan/
- Code: https://github.com/Aman-0402/Muskaan
- Look: white and coral, Outfit for headings, Nunito Sans for text. Content width at most 1450px. Phones from 320px.

## Editing

- Name, phone, address, hours, dentists, treatments (with sample prices) and the "Website by" line: `src/site.ts`.
- Pages: `src/pages/` (Home, Treatments, Book, About, Contact, NotFound). One HTML file per page (`index.html`, `treatments/`, `book/`, `about/`, `contact/`), each with `data-page`. A new page needs its HTML file, an entry in `build.rolldownOptions.input` in `vite.config.ts`, an entry in `PAGES` in `src/clinic.ts` and one in `views` in `src/App.tsx`.
- Pain finder: the logic and every answer are in `src/finder.js` (tested in `test/finder.test.mjs`); the page piece is `src/components/Finder.tsx`. It gives guidance, never a diagnosis, and always shows the emergency line.
- 3D jaw: the scene is `src/three/jaw.ts` (Three.js, loaded only when the viewer starts), the page piece is `src/components/Viewer.tsx`. It starts by itself on a wide screen with a mouse and a real graphics chip (`src/wants3d.ts`), and on a tap everywhere else. Treatment views (cavity, filling, crown, braces, implant) change the teeth marked `TARGET` and `IMPLANT` in `jaw.ts`.
- Booking: `src/components/Appointment.tsx` (validation and the WhatsApp message are in `src/logic.js`, tested). Links like `book/?treatment=filling&dentist=Dr.%20Meera%20Sahay&note=...` fill the form.
- Hindi: every visible text goes through `t()` or `rich()` from `src/i18n.tsx`; the English text is the key and its Hindi is in `src/hi.js`. Words that `logic.js` builds into sentences are in `src/locale.js`. `test/hi.test.mjs` fails if a `t("...")` text, or a sentence kept in a data file, has no Hindi. In dev, `window.__missing` lists any English text shown in Hindi without a translation.
- Opening: `src/components/Loader.tsx`, plain drawn SVG and CSS (`.mu-*` and `.intro-screen` in `src/index.css`): a tooth is drawn and filled, a sparkle lights it, a smile curves under it, then the name. Once per visit; `?intro` replays it; reduced motion skips it.
- Commands: `npm run dev` (port 5190), `npm test`, `npm run check`, `npm run build`.

## Rules

- After every change, add a Progress entry below, then commit and push to `origin/main` without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Keep `noindex`: the clinic is fictional. No real clinic's or dentist's name, no made-up phone number (the one in `src/site.ts`, 9852104967, is the developer's own and public), no invented reviews, ratings, patient counts or qualifications. Prices are samples and say so on the page.
- No photos of people. Pictures are drawn (SVG and the 3D model). Nothing is loaded from other sites except the map, and only when asked.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. No sideways scroll from 320px to 2560px.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one. The Hindi is in `src/hi.js`; a test fails if it is missing.

## New clinic checklist

Making this site for a real clinic (do not push a real clinic's data to this public repo; work in a copy):

1. `src/site.ts` and `src/hi.js`: name, tagline, phone without +91, address, `mapQuery`, hours, dentists and treatments, with Hindi for every new text. Keep names, qualifications, treatments and prices exactly as the clinic confirms.
2. `public/og.jpg`: redraw the 1200x630 share image with the new name.
3. Web address: `base` in `vite.config.ts`, the `/Muskaan/` links in the page HTML files (`og:url`, `og:image`), and `.github/workflows` if the repository name changes.
4. Remove the `noindex` meta tag, and add the clinic's real photos if it has them.
5. `npm test`, `npm run check`, `npm run build`, then check Home and Book at 390 px.

## Progress

- 2026-12-23: the 3D jaw was rebuilt (`src/three/jaw.ts`). Teeth now have real proportions and touch along a flattened-oval arch (shovel-shaped front teeth, pointed canines, cusped back teeth, tapering roots, shaded from cervix to edge). The gum is a lofted horseshoe that closes at both ends, and teeth roots stay inside it. A built-in studio light (`RoomEnvironment`, no download) gives the enamel, metal and gum a glossy look. In the treatment views the jaws part a little; the cavity, filling, braces (with coral bands) and implant (threaded post, gold abutment, crown) were redrawn to fit.
- 2026-12-23: first version. Five pages, English and Hindi, pain finder, 3D jaw with five treatment views, eleven treatments with sample prices, booking request and a short question form on WhatsApp, first-visit steps, two sample dentists, drawn opening. Checked: tsc, 33 tests, build, axe 0 on all pages at 1280 and 390 (English) and on Home at 390 (Hindi), no sideways scroll 320 to 2560 in English and at 320, 390 and 1280 in Hindi. Not tested: real iPhone, Mac or Android devices.

- 2026-12-30: made for Uttar Pradesh rules. Sample address moved to Lucknow. New Registration and rates section on About (linked from the footer): State Dental Council registration number for each dentist, clinic registration number, link to the rate list, and what the clinic does not claim (no cure promise, no before-and-after pictures, no invented reviews, not a diagnosis). Numbers are made up (`src/registration.ts`); replace them for a real clinic. Hindi added.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.

## Photos (2026-12-31)
Real stock photos from Pexels (free licence) now fill the Home hero, the "A calm room, gentle hands" strip, the two dentist cards and the About banner. They live in `public/photos/` and are credited in `PHOTOS.md`. The photos are stand-ins and do not show this clinic. Cropped and resized to webp. Footer says "Stock photos stand in for the real clinic." (Hindi in `src/hi.js`). Keep any new photo to free licences and credit it.
