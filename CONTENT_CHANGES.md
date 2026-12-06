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
