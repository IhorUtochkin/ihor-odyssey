# Ihor Utochkin — Mission Log

A new, separate personal website. It does not replace or touch the old portfolio (ihorutochkin.pages.dev).

Style: cinematic space opera — inspired by Dune, Interstellar and modern aerospace design.

## Tech

- [Astro](https://astro.build) — static site, very fast
- [GSAP](https://gsap.com) — ScrollTrigger, SplitText, Flip (all free)
- [Lenis](https://lenis.darkroom.engineering) — smooth scrolling
- Fonts are self-hosted with Fontsource: Michroma (display), Sora (body), JetBrains Mono (labels)

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output goes to dist/
npm run preview
```

## Where to change things

| What | File |
| --- | --- |
| All text, projects, roadmap, jokes, links | `src/data/site.ts` |
| Colours, fonts, buttons, cursor, HUD | `src/styles/global.css` |
| Every animation and the starfield | `src/scripts/main.ts` |
| Each section's layout | `src/components/*.astro` |
| Page order | `src/pages/index.astro` |

## To do before going live

1. Add your real LinkedIn and GitHub links in `src/data/site.ts` (`linkedin`, `github`).
2. Add your CV: put the PDF in `public/` and set `cvUrl` (for example `/Ihor_Utochkin_CV.pdf`). Consider a version without your phone number.
3. Replace the illustrated sample frames with real photos: put images in `public/photos/`, add an `img` field to `photos` in `src/data/site.ts`, and render an `<img>` in `src/components/OffDuty.astro` instead of the scene SVG.
4. Add your photo for the crew ID card: `crew.photo` in `src/data/site.ts`.
4. Set `site` in `astro.config.mjs` to your real domain.
5. Read every line of text and make it sound like you.

## Deploy on Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- The `functions/` folder (the admin API) is picked up by Cloudflare automatically.

## Admin panel (`/#admin`)

Open the site with `#admin` at the end of the link, for example `https://your-site.pages.dev/#admin`.

**What you can do**
- **Edit text** – click any heading, paragraph, tag or label on the page and type.
- **Images** – replace your crew-card portrait and each photo frame (images are resized in the browser).
- **Planets** – pick a different world (ocean, gas, desert, forest, ice, data, lava, crystal, earth, bloom) for every mission.
- **Upload CV** – a PDF (under 4 MB). Every "Download CV" link then gives that file.
- **Add mission** – new project cards on the home page; remove them again from the same drawer.
- **Export / Import** – a JSON backup of all your edits.
- **Save** – stores the edits. **Reset** (press twice) removes them all.

**Turn on saving for every visitor (one time, about 5 minutes)**
1. Cloudflare dashboard → *Storage & Databases* → *KV* → *Create* a namespace, e.g. `mission-log-content`.
2. Your Pages project → *Settings* → *Bindings* → *Add* → *KV namespace*. Variable name: `CONTENT`, namespace: the one you just made.
3. *Settings* → *Variables and Secrets* → *Add* → type **Secret**, name `ADMIN_PASSWORD`, value: a strong password you choose.
4. Redeploy. Now `/#admin` asks for that password, and saved edits are shown to everyone.

**Security**
- The password is only in the `ADMIN_PASSWORD` secret in Cloudflare. It is never in this code or on GitHub.
- On any real address the panel always asks for the password. If the secret or the KV binding is missing, or the site is not deployed as a Pages project, the panel stays **locked** and says what is missing.
- Lock-out: after **5 wrong passwords** from one visitor, that visitor is blocked for **15 minutes** (even the right password is refused). Saving uses the same check. A correct login resets the count.
- Only on your own computer (`localhost`) can the panel run without the server; edits are then saved in that browser only. You can use Export there and Import on the live site.

How it works: `src/scripts/admin.ts` (panel), `functions/api/content.ts` (read: public, write: password), `functions/api/login.ts`, `functions/api/_auth.ts` (constant-time password check).

## Content you can add (in `src/data/site.ts`)

- **`now`** — the "Current orbit" block in About me. Update it every few weeks.
- **`story`** on a mission — the case study on its page (problem, role, approach, result, what I learned). Future Cast and Project 300 have DRAFTS: rewrite them in your own words.
- **`media`** on a mission — screenshots: put files in `public/media/` and list them, e.g. `{ src: 'media/fc-dashboard.jpg', caption: 'Dashboard' }`. The first one is shown wide. Empty slots are hidden from visitors and can also be filled from `/#admin` → Images.
- **`repo`** / **`link`** on a mission — "Source code" and "Visit" buttons.
- **`albums`** — the photo albums (home page strip and the Photography page). Photos live in `public/photos/<album>/` as `<name>.jpg` (large, up to 2000 px) and `<name>-s.jpg` (small, 720 px), without GPS or camera data. Each album lists its photos in viewing order; the first one is the cover. Album covers can also be replaced in `/#admin` → Images.
- **`crew.photo`** — the Crew ID card portrait, `public/photos/crew.jpg` (800 × 1000).
- **CV** — `cv.html` is built automatically from this file. "Print / save PDF" makes a clean one-page PDF.

## Before going live: your domain

Set `site` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt` to your real address. `sitemap.xml` is generated for every page.

## Day side / night side

The sun / moon button in the header switches to a light "day side" theme. The choice is remembered in the browser. Colours are CSS variables in `src/styles/global.css` (`html[data-theme='day']`).

## Features worth knowing

- **Decode effect:** text stays hidden until it is on screen, then decodes (`scramble`, `onSeen` in `src/scripts/main.ts`).
- **Dedicated pages:** every mission, discipline and flight-log entry has its own page (`mission-*.html`, `field-*.html`, `log-*.html`), with a cinematic letterbox transition between pages.
- **Ambient sound:** the button in the header plays a soft space drone made live with the Web Audio API (`src/scripts/extras.ts`). Off by default.
- **Keyboard:** J / K jumps between chapters, ? shows help, Esc closes menus and dialogs.
- **Altitude HUD:** counts down from 412 km to "Touchdown" as you scroll; T+ timer shows time on the page.
- **Print:** a clean light version for recruiters (print styles in `global.css`).
- **SEO:** Open Graph image `public/og.jpg`, Twitter card, JSON-LD Person, `robots.txt`, custom `404` page.

## Easter eggs (`src/scripts/eggs.ts`)

- Konami code ↑↑↓↓←→←→BA — hyperdrive
- Type `magnus`, `spice`, `hire` or `hello`
- Click the moon 3 times · click the star · click the spaceship · click the footer satellite
- Click the logo 3 times — barrel roll
- Switch tabs and look at the tab title
- Open the browser console

## Accessibility

- Respects "reduce motion": no loader, no smooth scroll, no scroll animations.
- Works without JavaScript (all content is in the HTML).
- Custom cursor only on mouse/trackpad devices.

## Mission emblems (instead of planets)

Some missions can show a custom emblem instead of their planet. They are drawn in `src/lib/emblems.ts`.
- Lumen (HWT) uses `emblem: 'lumen'` in `src/data/site.ts`: Lumi the firefly inside a ring of five habits, three done.
- To bring the planet back: in `/#admin` → Planets, pick a planet for that mission and press Save. Or remove the `emblem:` line in `site.ts`.
- To add a new emblem: write a function in `emblems.ts`, add its name to `EMBLEMS` and `emblemName`, then set `emblem: '<name>'` on the mission.

## Case-study pages

Full case-study pages: Lumen (`mission-hwt.html`) and Future Cast (`mission-fc-01.html`).
- Text and image lists: `src/data/lumen.ts`, `src/data/futurecast.ts`. Shared shape: `src/data/casestudy.ts`.
- Images: `public/media/<project>/`, lossless WebP; gallery screens also have a small `-s` preview.
- A mission uses its page with `caseStudy: '<name>'` in `src/data/site.ts`.
- Screens can be phones (`screenShape: 'phone'`) or desktop (`'desktop'`). Filter buttons come from `filters`.
- A screen with `long: true` (a full-length capture) opens in a scrollable view.
