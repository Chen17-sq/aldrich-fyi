# Aldrich FYI

The personal website of **Aldrich Chen / 陈思蕲** — Tech Investor at Hillhouse Investment.

Production: https://aldrich.fyi

## Interactive desk · December 13, 2026

The three demos share a stack of paper. Scroll through the stack on a large screen or select a title to bring a demo forward. On short or narrow screens and with reduced motion enabled, the titles switch demos without holding the page in place. Arrow keys, Home and End also work when a title has focus. The external links stay separate, and each demo keeps its state as you move between them.

## Day and night · December 12, 2026

The two covers tell different parts of the same story. Day opens with early-stage investing. Night starts with an example from the transcript editor. Select either edition below the fold illustration or activate the crane. The front-page links change order with the story. The portfolio includes all 24 companies. Hillhouse has two groups, while all seven HongShan entries appear under Deal execution. A compact list provides a second way to read the portfolio.

The portfolio groups investments by firm and role. Use a verified company name as the heading, with individual product links beneath the description. If there is no distinct company name, use the product name and link directly to it. Reserve the full card link for the company or its only product. Multiple products without a company site each have their own link. Leave unverified destinations as plain text.

The crane, multi-stop flight path and landscape use inline SVG. A small generated grain tile is shared by the paper folds. Hold the cover crane or the space bar to separate six folded panels. Move the pointer to change perspective and release to reassemble them. A tap or Enter switches editions, starting at the sun when the View Transition API is available. Scroll to follow the crane along the route and into the postmark. Return to the cover to see the folds come together. At night, two layers of stars move with the pointer. Reduced motion disables movement. English text, section links, contact details and all entries remain available without JavaScript. The site remembers language, edition and layout only when browser storage is available.

The three project covers are working demos. Select one misspelling in clearscript to fix all three, drag an OpenPersona node or use the arrow keys to move it, and click or swipe the Kickstarter cover to turn the page. Project names and the links below them still open their destinations. The paper fetches a public excerpt from https://ks.aldrich.fyi/editions/latest.html as it approaches the viewport. It keeps a dated archive on screen if the feed is unavailable. Only text from the issue is displayed.

Each portfolio illustration responds to the entire entry, including plain company names and entries without a website. Hover, tap or focus an existing link to see the gesture. Math Magic folds from a line into a cube. Only the destinations marked with arrows open a website.

Click the cover clock to cycle between Beijing, San Francisco, New York and London. The cover theme stays independent. The stamp by the contact information shows the issue number and the date in Beijing. Press it to refresh the postmark. A successful copy also makes an impression.

## Previous revisions

### Personal introduction · November 5, 2026

The About section carries the approved two-paragraph introduction in Simplified Chinese, Traditional Chinese, English and French. It includes the AI2C software/hardware and AI infrastructure focus, HongShan experience, full university name and AccSeed+ background. English remains the first-visit default, with complete HTML content available before JavaScript runs.

The introduction uses two reading columns on wider screens and stacked paragraphs on phones. Personal and work email addresses have separate labeled `mailto:` links; long addresses can wrap without losing characters. The existing WeChat number, portfolio, tools and masthead animation are retained. Search and sharing descriptions reflect the updated investment focus.

English and French copy has been edited for idiomatic phrasing. All four introductions emphasize the name, investment focus and linked references. Firm and university names link to their official sites, AccSeed+ to its project profile, and the three tool references to their product or repository. The invitation to say hello jumps to the contact section. Links remain visibly underlined, and the same markup is present in the English no-JavaScript fallback.

Browser checks cover all four languages at 1440, 768, 390 and 320 pixels, complete text and email rendering, About navigation state, visible keyboard focus and the no-JavaScript fallback. The approved Chinese text is checked verbatim; existing portfolio translations and all 24 entries and three tools are preserved.

### Name motion · November 4, 2026

The masthead now responds to cursor proximity with a smooth, local change in Bodoni Moda's variable weight (400–740). Measured letter centers stay fixed, so the heading does not push adjacent letters or alter the page layout. A short, one-time weight wave introduces the effect on desktop and touch screens.

The original heading remains the sizing and accessible text; decorative glyphs are hidden from assistive technology. Reduced motion and print use the original static heading. Pointer exit restores the resting weight; scrolling, resizing, blur and visibility/preference changes clear the effect. Animation frames stop after the letters settle. No font, dependency or content changes are needed.

### Folded-paper design preview

The `design/mono-color-20261031` branch implements the approved blue-and-terracotta folded-paper direction. **Aldrich approved publication of the sixth revision on October 31, 2026.** The branch retains the local review history.

- Bodoni Moda display type and Inter text on a neutral-white canvas.
- Cobalt `#2148B8`, terracotta `#C65F38`, paper `#FAFAF7`.
- A single illustrated cover, a section index, and open portfolio and tool layouts.
- All 24 portfolio entries, three tools, contact links, and four original languages retained.
- Brief entrance transitions and restrained paper movement; reduced-motion preferences respected.

The sixth review revision finishes the approved design with a compact FYI browser icon and a matching folded-paper social cover. The icon uses the site's licensed Inter outlines and includes its license; it needs no font request. Open Graph and large-image card metadata reference the production image path, which will become available only after an approved deployment. The review ZIP includes the brand assets for inspection.

Mobile refinements loosen multiline Chinese titles, protect long names and URLs, and give the narrow French closing statement more room. Shared motion timings keep UI responses consistent; touch devices get shorter, lighter article entrances. Portfolio staggering follows actual rows at one, two and three columns. Navigation now respects the requested introduction column when two sections share a desktop baseline, including fragment-history changes.

The distinct clickable tool covers from revision five remain: an abstract newspaper for Kickstarter China Tracker, a waveform and editing lines for clearscript, and a connected memory graph for OpenPersona. These are decorative illustrations of their purpose, not product screenshots or real data. Desktop firm labels stay in view while reading their entries; a thin line tracks progress through the article. The closing email link has its own prominent row.

The larger chapter titles, distinct investment/execution hierarchy, embedded fonts and Chinese spacing from revision four are retained. Company dates, roles, descriptions and groupings come from the original website, not the generated art-direction mockup. Portfolio lift, icon inversion and one-time content entrances remain, with reduced-motion support.

Design reference: [mono-color-skill](https://github.com/yanliudesign/mono-color-skill). The folded-paper illustration was generated for this site from the approved visual concept.

## Files

- `index.html` — content and semantic structure.
- `assets/fonts.css` and `assets/fonts/` — local variable fonts, source records and licenses.
- `assets/site.css` — typography, layout, responsive behavior and motion.
- `assets/content.css` — lower-page backgrounds, portfolio interactions and section entrances.
- `assets/site.js` — translations, navigation state and small interactions.
- `assets/desk.js` and `assets/desk.css` — scrolling, direct selection and layout for the three demos.
- `assets/crane-cover.png` — 1600 × 840 social preview of the daytime edition.
- `assets/folded-paper.png` and `assets/social-cover.png` — previous cover artwork retained for older links.
- `assets/favicon.svg` — self-contained FYI mark, generated by `scripts/build-brand-icon.py`.

The website has no build step. Open `index.html` in a browser, or serve this directory with any static HTTP server. Bodoni Moda and Inter are served locally; the review copy embeds both fonts and their licenses for offline use. Chinese uses explicit Simplified and Traditional system-font fallbacks.

For a single-file review copy with the artwork, CSS and JavaScript embedded:

```sh
python3 scripts/build-preview.py
```

Open `review/Aldrich-FYI.html` in a browser, or send the accompanying `review/Aldrich-FYI.zip`. Generated review files are ignored by Git. Their content comes directly from the website source.

## Validation

Run `for file in assets/*.js; do node --check "$file" || exit 1; done`, then `python3 scripts/build-preview.py`. The packager checks offline references and ZIP integrity. Open the generated HTML without network access and verify the cover, four languages, navigation, portfolio layouts, tools and email links.

For the December revision, Chromium checks covered 20 viewport sizes from 320 to 1920 pixels, both covers and all four languages. Additional checks covered reduced motion, motion settling after hover and theme changes, keyboard dismissal, language and theme persistence, the no-JavaScript fallback, and offline use. Copy actions were tested with a mock clipboard. The public social image can be checked after deployment.

## Hosting

Cloudflare Workers Builds serves this static repository using `wrangler.jsonc`; the GitHub check is `Workers Builds: aldrich-fyi`. Production follows `main`. Review HTML/ZIP files stay outside Git. `DEPLOY.md` contains the older Pages setup instructions and is not the current deployment path.
