# Portfolio Website

My personal portfolio — a single dark page that treats my projects the way a good product site treats a product: real numbers up front, depth one click away.

## Why it looks the way it does

I wanted the site to feel like [triage-sec.com](https://www.triage-sec.com/): near-black, one restrained copper accent, big quiet typography, and scroll motion that feels expensive without ever hijacking the page. I did a full teardown of that site's shipped CSS/JS before building — the palette (`#0a0a0a` / `#0d0d0d` bands, warm off-white `#f5f4f0`, copper `#dfa684` reserved for data), the expo-out `[.16,1,.3,1]` easing signature, the film-grain overlay, the conic rotating border, the ghost-button wipe — and rebuilt those mechanics from scratch here.

The content rule is stricter than the aesthetic one: **every number on the page comes from a committed benchmark, test run, or captured output in the project repos.** The hero terminal shows real `BENCHMARKS.md` tables and real captured UART markers; the benchmark bars are real measured comparisons (37.8M vs 12.8M ops/s; 1.3 ms vs 467.8 ms scrub-back; priority inversion 0 vs 7 preemptions). If a repo didn't measure it, the site doesn't claim it.

One detail I'm fond of: the teardown revealed the reference site's sans font token (`Akkurat`) is never actually loaded — its pages really render in the Apple system font. So this site uses the same rendered stack (`-apple-system` / SF Pro + Geist Mono for metrics and code), which is both pixel-faithful and zero webfont bytes for the sans.

## Stack and design decisions

- **Vite + React 19 + TypeScript (strict)** — a static single page; no backend, no CMS.
- **Tailwind CSS v4** — tokens live in `src/index.css` under `@theme`; there is no `tailwind.config`.
- **Motion** for scroll-triggered reveals (`whileInView`, animate-once) and the springy scroll-progress hairline.
- **Lenis** for inertial smooth scrolling, disabled under `prefers-reduced-motion` along with every CSS animation.
- **All content is data** — `src/data/` holds profile, experience, skills, and the ten project cards as typed objects. Adding a project never touches a component.
- **No UI/chart libraries** — the terminal, marquees, and benchmark bars are hand-built DOM, which is sort of the point.

Tradeoffs I accepted: the marquee columns duplicate their DOM for a seamless loop (aria-hidden on the copies); the benchmark charts hard-code their two-bar comparisons rather than reading repo files at build time — honest but manual to update.

## The human section

`#life` ("Off the clock") is a masonry of real photos — the Drake-silkscreened buck-converter PCB, the X5, crew hikes — plus two config-file-styled tiles for music and hoops. Photos live in `public/images/life/` and are described in `src/data/life.ts`. The UT Tower photo is from Wikimedia Commons ("University of Texas Main Building Tower 2", CC0 / public domain); everything else is mine.

## Run it

```sh
npm install
npm run dev        # dev server on :5173
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```

Live at [siddharthag09.github.io](https://siddharthag09.github.io/), deployed by GitHub Actions on every push to main.

## What's next

- A real `og:image` for link previews.
- Per-project case-study pages, all ten repos have READMEs worth linking deep into.
- A build-time script that pulls metric values straight from each repo's `BENCHMARKS.md`, so the site can't drift from the sources.
