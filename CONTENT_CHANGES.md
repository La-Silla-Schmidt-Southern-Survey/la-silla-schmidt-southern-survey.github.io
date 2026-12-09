# Content changes vs the WordPress site

Populated during Phases 1–2. See PLAN.md §6 for the known inconsistencies.

## Timeline (team-confirmed, 2026-12-06)

- Camera shipped from Yale to La Silla in **Nov 2024** (current site says Oct 2024).
- Camera **installed on the telescope in Mar 2025** (new).
- **Removed:** "First light, Nov 2024", "Survey begins, Jan 2025" and "First alerts, Feb 2025" (current site).
- **Added (planned):** survey begins **Dec 2026**; first alerts issued, likely **Dec 2026**. Mark as done only once the team confirms.
- **Added (done):** Jun 2026, radio link for data transfer installed; Jul 2026, operations paused for 5 months following a historic storm.
- TODO(LS4 team): storm details for the page (what happened, the exact pause dates), if the team wants them; none are stated yet.
- Home-page status line and draft news posts updated to match.

## Phase 1 migration (current-site content only)

Wording is carried over from ls4.org as-is, apart from these edits:

- **Survey name:** the acknowledgement said "La Silla Southern Sky Survey"; now "La Silla Schmidt Southern Survey".
- **Spelling:** "Millenium" → "Millennium" (acknowledgements). "gramt" → "grant" (Cosmology). EC member at Bar-Ilan: "Sougmanac" → "Soumagnac". TODO(LS4 team): confirm the spelling.
- **Typography:** filter names italicised; "−80° < Dec < +20°" replaces "-80o < Dec < +20o".
- **Renamed URLs** (old URLs redirect): technical-specifications → `/about/telescope-and-camera/`; `/about/partners/team/` → `/about/team/`; `/science/multi-messenger-astronomy/` → `/science/multi-messenger/`; `/science/physics-of-supernovae-and-extragalactic-transients/` → `/science/stellar-explosions/`; `/science/galactic-variables-and-transients/` → `/science/galactic-transients-and-variables/`; `/survey/pipeline-and-alerts/` → `/data/pipeline/`. Page titles are unchanged until Phase 2.
- **`/about/`** on ls4.org repeated the home-page text; it is now an About page with that text and links to the sub-pages.
- **Survey page** now links to the pipeline page at its new address.
- **Timeline:** see the section above (team-confirmed changes). The "PASP publication" milestone is left out until the publication month is known.
- **Institutions:** countries added to `institutions.yaml` (schema field); no logos or links yet.
- **Not carried over:** the WordPress theme credit and search icon; the "Northwestern-hosted mirror" link (§12 question 8).
- TODO(LS4 team): the Public Survey page says "early flashes from thermonuclear survey", which looks like a typo ("supernovae"?). Kept as published.
- TODO(LS4 team): photo credit for the dome photo and the news-post image.
- TODO(LS4 team): `/data/` is a short placeholder until Phase 2 (brokers, schema, contact).

## Phase 2 (updates from the survey paper, Miller et al. 2025)

Source for everything below: the paper (arXiv:2503.14579 v1), unless noted. Numbers live in `src/data/specs.yaml` with a source for each.

**New pages:** `/survey/rubin-synergy/` (§III.3–III.4), `/publications/`, `/data/` (alerts), and expanded `/data/pipeline/` with a flow diagram (§II.2). Draft news posts (`draft: true`, not published): camera ships (Nov 2024), camera installed (Mar 2025), survey paper on arXiv (Mar 2025).

**Replaced (current site → paper):**

- Public Survey: three components (wide 3-day, narrow 1-day, Galactic 2-day) → LEG (~50% of public time, ~7,000 deg², 3-day), FOOT (~25%, ~1,200 deg², 1-day) and SOLE (~25%, ~1,200 deg², ~1-day). Plan §6 row 1.
- Depth: i ≈ 21, z ≈ 20.25 (dark time) → g ≈ 21.5, i ≈ 20.9, z ≈ 20.3 (5σ, 45 s). Row 2. The dark/bright table is no longer shown.
- Overhead: "+15 s readout/slew" → readout ~17 s (dual amplifier) or ~34 s (single amplifier). Row 3.
- Nightly area: ">10,000 deg² a night", "~9,000 deg²" and ">5,000 deg² twice nightly" are removed. The paper gives program areas, not nightly areas. Row 4.
- Cosmology: ≥800 SNe Ia anchor, 5,000 SNe Ia over 20,000 deg², 2-/4-day cadence → ~4,000 well-calibrated southern SNe Ia as anchor; ~4,000 to z ≈ 0.1 for peculiar velocities; fσ₈ projections. Row 5.
- Science working-group names → the paper's names (Physics of Stellar Explosions, Multimessenger Astrophysics, Galactic Transients and Variables; Cosmology without "with Supernovae"). Row 6.
- Partnership survey: "initial proprietary period" → ~30 days; deep fields (Euclid, ULTRASAT); GW ToO triggers. Row 8.
- Alerts: now says alerts go through SCiMMA to brokers, with an LSST-based schema. Row 9. No brokers are named.
- Telescope page: CCD type, filters (Asahi Spectra, LSSTCam design, ~2% pixels lost at joints), five-year ESO lease (About page).

**Added to science pages:** TDE demographics, jetted TDEs, ANTs and BFFs (Massive Black Holes); infant SNe, SESN mass loss, engine-driven transients, SLSNe, early SNe Ia, red and dust-obscured events, Ca-strong transients, TiDES (Stellar Explosions); GW170817 context, ToO goals, neutrino sources (Multimessenger); evolving dark energy, Hubble tension, standardisation systematics, SNe II-P, PANDORA calibration, lensed SNe (Cosmology); microlensing, compact binaries, RR Lyrae (Galactic). Wording is the team's own summary, not copied from the paper.

**Figures (credited "Miller et al. 2025, PASP 137, 094204, CC BY 4.0"):** 1 (étendue), 3 (SN Ia with LS4+LSST), 5 (TDE light curves), 6 (follow-up latency), 7 (kilonova light curves), 9 (Galactic plane field). Figure 2 is recreated as an SVG focal plane. Figures 4 and 8 are not used yet.

**Decisions to review**

- Science cards on the home and science pages are text only. The paper's figures are wide plots that crop badly into card thumbnails, so each figure appears on its own science page instead.
- Contact page (`/contact/`) is not built: no contact details are known.
- The `Cadence` diagram on the Public Survey page is schematic, built from the paper's description, not from survey logs.
- Home status line: "The survey starts in December 2026, with first public alerts expected the same month." Update once confirmed.

**TODO(LS4 team)** (shown only in dev builds, listed here for review)

- Final acknowledgement paragraph (copied into papers).
- Readout mode and overhead to quote for routine operations; whether to restore the dark/bright depth table.
- Alert brokers, stream/topic names, schema documentation link, data-release plans, public contact address.
- Names of the science working-group chairs.
- Working-group contacts on each science page.
- Current LVK observing-run status for the Multimessenger page. The paper's planned O4/O5 dates are not used.
- Membership/joining process for the Partners page; partner logos.
- Photo credits (dome photo, news-post image); more photographs (§7.5).
- Other LS4 papers for `/publications/`; PASP publication month for the timeline.

## Purdue University added (2026-12-07, team request)

- Added to the acknowledgement text ("Project operations are covered by ... Queen's University Belfast, Purdue University, and the University of Birmingham"). The wording is the same whichever category Purdue is in.
- Purdue is a **New Member**, its own category, listed in a separate "New Members" section on the Partners page (tier `new-member` in `institutions.yaml`). It is not counted among the Institutional Collaborators (still 10).
- TODO(LS4 team): the plan has no description of what a New Member is or does, so the Partners page gives the heading and name only. Add a sentence if wanted.
- Acknowledgement order (team request, 2026-12-07): both lists are alphabetical, ignoring a leading "the"/"The" (so "The Regents of the University of California, Berkeley" sorts under R). Because Southampton now ends the operations list, "the University of Birmingham" became "University of Birmingham" and "University of Southampton" is last after "and". No institution was added or removed by the reordering.

## Team and acknowledgement order (2026-12-07, team request)

- Executive Council member for the University of California, Berkeley: Dr. Joshua Bloom replaced by **Dr. Raffaella Margutti**.
- Acknowledgement, Founding Members list: **Northwestern University first**, then the rest alphabetically (ignoring a leading "the"/"The"). The Institutional Collaborators list stays fully alphabetical.
- TODO(LS4 team): confirm titles for the Executive Council (all are shown as "Dr.").

## Phase 4 additions

- Added site search (Pagefind) at `/search/`, linked in the header.
- Added `scripts/sync-ads.mjs` and `.github/workflows/sync-ads.yml` to refresh `publications.yaml` from an ADS library. TODO(LS4 team): create the ADS library, then add the `ADS_TOKEN` secret and `ADS_LIBRARY_ID` variable. The script has not yet been run against the live ADS API.
- Publication cards show an ADS link when `ads` is set (survey paper uses `https://ui.adsabs.harvard.edu/abs/arXiv:2503.14579`).

## Restyle R1 (shell: tokens, fonts, header, footer)

- Adopted Ved Shah's design tokens, fonts (self-hosted Archivo Variable, Source Serif 4 Variable, IBM Plex Mono), sticky header with dropdowns, dark footer and the shared `site.js`. Design adapted from https://github.com/dev-ved30/ls4-website (MIT).
- The header has no "Get alerts" button for now (the alert details are still TODO(LS4 team)). Add it back in `Header.astro` when alerts are public.
- Footer credit: "Site design: Ved Shah, Adam Miller and Claude." (The request said "Ved Shad"; the licence says Ved Shah.)
- Contrast test updated to the new colour pairs. Ved's filter colours are below 3:1 against the dark panel, so the test now checks the cream CCD labels against each filter colour instead (3:1, large text); the label carries the filter name.
- Logo replaced by the 1024 px version; favicon (PNG) and the default social image regenerated from it. Removed the old home mock-up page.
- Fixed a bug in the reference design: the mobile menu was positioned `fixed` inside a header with `backdrop-filter`, which collapses it to zero height. It is now absolutely positioned below the header.
- Keyboard note: the dropdown links are real tab stops, so a full Tab pass has about 25 more stops than before. The skip link is still first.

## Restyle R2 (interior page system)

Layout-only differences found by the content guard (each explained):

- **Team:** the decorative initials in circles (AM, PN, ...) were dropped, because the new profile and roster styling has no avatars. The Executive Council is now a two-column table, so each name and institution sit on one line. No wording changed.
- **Telescope and camera:** added the photograph of the CCD mosaic ("The mosaic of 32 CCDs in the LS4 camera. Photo: Kenneth Lin, UC Berkeley.") and the filter buttons "g", "i", "z" of the focal-plane diagram. The photo's caption is new text; confirm it.
- **Timeline:** the date and title now sit on separate lines. No wording changed.

Other R2 notes:

- New shared files: `src/data/nav.ts` (one source for header and sub-nav), `SubNav`, `Pager`, `Photo`, `src/styles/page.css`, `src/styles/focal.css`.
- The focal-plane diagram keeps our paper Figure 2 layout. The i filter colour is darkened a little (`--band-i` #b05526 instead of Ved's #c8692f) so the cream CCD labels reach 4.5:1; the g labels are dark for the same reason. The contrast test checks all three.
- The content guard ignores `<nav>` elements (breadcrumbs, sub-nav, pager) and now reports "layout-only" when only the grouping of the same words changed.
- Pager (previous / next) appears on science pages and survey sub-pages.

## Restyle R3 (science)

- Added `tools/make_art.py` (adapted from Ved's generator) and the five generated SVGs in `src/assets/art/` (identical to Ved's drawings; re-run with `python3 tools/make_art.py`). They are inlined by `Art.astro`, animated by `src/styles/art.css`, and decorative (`aria-hidden`).
- Science frontmatter has a new optional `art:` field (`multi-messenger`, `cosmology`, `massive-black-holes`, `stellar-explosions`, `galactic`). This is the only content-file edit.
- Science index is now numbered rows with a thumbnail (the thumbnails replay when scrolled into view). Each row keeps the working group's one-line summary under the title; Ved's rows show titles only.
- Science pages show the illustration in the page header; "Key goals" lists use large numerals.
- Reduced motion: every illustration shows its final frame, and the pulsating star is still. (The old global stylesheet had a rule that switched off all animation, which left the first frame showing; it is removed.)
- The accessibility check now runs with reduced motion, because axe sampled colours mid-fade on the new animated titles and reported false contrast failures.

## Restyle R4 (home page)

- New night-sky hero: canvas star field (twinkling stars and an occasional supernova-like brightening), the stacked title, the logo rising over the ridge. The canvas pauses when off-screen or the tab is hidden and is static under reduced motion. The `<h1>` is real text.
- The hero holds our existing one-line description and the survey-status line (moved from the old hero panel, word for word) and an "Explore the survey" button. There is no "Get alerts" button in the hero or the header for now. **The "For astronomers" band lower on the home page still has its "Get LS4 alerts" button (existing content); remove it too if alerts are not yet public.**
- Content guard differences, all layout-only except the removed hero button: the science list is regrouped (title and summary on one line); the hero "Get alerts" button was removed.
- Page order: hero, stripes, "What LS4 does" with the focal-plane diagram and the dome photo, key numbers strip, numbered science rows with animated thumbnails, latest news and the survey paper, For astronomers band, Founding Members (kept, restyled as a ruled list), and a four-column directory built from the site map.
- The dome photo is now Ved's 1800×1200 version (was 1500×400). **TODO(LS4 team): photo credit.** Ved's repository does not give one.
- News entries and publication entries now use Ved's entry layout everywhere they appear (the news index and the publications page get the same look; R5 will finish those pages).
- Lighthouse (mobile) for the home page: 100 / 100 / 100 / 100.

## R5: survey, data, publications, news, search, 404, style guide

- New page `/ls4-2025-team-meeting/` with the details from Ved's page, in past tense (the meeting took place 5–7 March 2025). Registration, travel and accommodation logistics are omitted because the meeting is over. Linked from the About menu and footer.
- Survey overview: the 90%/10% split is now a bar whose two segments link to the public and partnership pages (text now reads "Public survey 90% 10%"; the 10% segment has an accessible label). Layout-only otherwise.
- Public survey page: the schematic week now shows its labels as chips (text unchanged apart from the removed caption sentence order).
- Publications: "Copy BibTeX" and "How to cite LS4" sit in a row (the "·" separator was dropped).
- 404 page now offers links to the main sections, including search.
- Headings use LS4 red (`--heading` in `tokens.css`); Ved's site uses ink.
- Old stylesheet `global.css` and the old token names were removed; `/styleguide/` was rebuilt for the new system.
