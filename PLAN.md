# LS4 Website Rebuild — Build Plan for Claude Code

> **How to use this file:** Put it at the root of a new, empty repository named **`la-silla-schmidt-southern-survey.github.io`** in the **`la-silla-schmidt-southern-survey`** GitHub organisation, saved as `PLAN.md`, and tell Claude Code: *"Read PLAN.md and carry it out phase by phase. Stop at the end of each phase so I can review."* Sections 4–6 hold the content. **Section 7 (design) is binding: read it before writing any CSS.** Section 12 lists facts to check with the LS4 team before launch.
>
> **Before starting, complete §0 (prerequisites).** Claude Code's first action in every session is the §0.3 environment check.

---

## 0. Prerequisites (do these before Phase 0)

### 0.1 Software on the computer where Claude Code runs
| Tool | Needed for | How to install |
|---|---|---|
| **Node.js 22 LTS or later** (includes `npm`) | Building and previewing the site | **macOS:** `brew install node@22` (Homebrew), or the installer from https://nodejs.org. **Windows:** the installer from https://nodejs.org, or `winget install OpenJS.NodeJS.LTS`. **Linux:** `nvm install 22` via nvm (https://github.com/nvm-sh/nvm). Open a new terminal afterwards and check `node -v`. |
| **git** | Committing and pushing | Usually present; macOS: `xcode-select --install`; Windows: https://git-scm.com |
| **GitHub CLI `gh`** (optional) | Opening PRs and checking workflow runs from Claude Code | `brew install gh` / `winget install GitHub.cli`, then `gh auth login` |

Without `gh`, Claude Code pushes branches with git and you open PRs on github.com.

### 0.2 Reference files in `reference/`
| File | What it is |
|---|---|
| `reference/ls4-logo.(svg/png/jpg)` | The original LS4 logo, highest resolution available (vector if one exists) |
| `reference/current-home.png` | Full-page screenshot of https://ls4.org/ |
| `reference/current-inner.png` | Full-page screenshot of one inner page, e.g. https://ls4.org/survey/public-survey/ |

**If you don't have the original logo file**, Claude Code fetches what the current site serves and saves it to `reference/` (and notes it is low resolution):
- Logo (300 px): `https://ls4.org/files/2024/03/LS4_logo-4ad80979393f00f0-300x300.jpg`
- Header photo of the Schmidt dome: `https://sites.northwestern.edu/ls4/files/2024/03/cropped-SchmidtDome-bfa07a0571bd7b29-1.jpg`

**If no screenshots are supplied**, Claude Code takes them itself once Node is installed: `npx playwright install chromium`, then `npx playwright screenshot --full-page https://ls4.org/ reference/current-home.png` (and the same for the inner page).

If neither the download nor the screenshots work (e.g. no network access to ls4.org), Claude Code **does not stop**: it uses the provisional palette in §7.2, marks the colours as provisional in the style guide, and lists "supply logo file" in the Phase 0 PR.

### 0.3 Environment check (Claude Code's first step in every session)
Run `node -v`, `npm -v`, `git --version`, `gh --version`, and `ls reference/`. Then:
- **Node missing or older than 22:** do every Phase 0 step that only writes files (§11, Phase 0a), commit and push them, then stop and tell the user exactly which install command from §0.1 fits their operating system. Don't try to install Node yourself unless the user asks.
- **Reference files missing:** try the fallbacks in §0.2; carry on with whichever succeed.
- **`gh` missing:** carry on; push branches with git and give the user the PR link to open.
- Pushing early work is fine and encouraged: GitHub Actions builds and deploys the site even when Node isn't installed locally, so the site can be checked at `https://la-silla-schmidt-southern-survey.github.io/`.

## 1. Goals and non-goals

**Goals**
1. Replace the WordPress site at **https://ls4.org** (Ample theme, NUsites) with a fast, modern, static site that has no database and no plugins to keep updated.
2. Keep every piece of content on the current site, and update it to match the survey paper (Miller et al. 2025, see §2).
3. Host the source on GitHub and serve it with **GitHub Pages**, deployed by GitHub Actions on every push to `main`.
4. Let scientists without web experience edit content: Markdown and YAML files only, with no HTML for routine updates (news, team, publications, timeline).
5. Keep current URLs working so existing links and search results don't break.

**Targets:** Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO on mobile. First page load under 200 KB of JavaScript-free HTML+CSS (images excluded). WCAG 2.2 AA.

**Non-goals (for now):** live alert streams, user accounts, a members-only area, or a CMS backend. The site links out to brokers and data services; it doesn't host them.

---

## 2. Source material

### 2.1 Current site (copy wording and images from here)
| Page | URL |
|---|---|
| Home | https://ls4.org/ |
| Timeline | https://ls4.org/about/timeline/ |
| Technical Specifications | https://ls4.org/about/technical-specifications/ |
| Partners | https://ls4.org/about/partners/ |
| Team | https://ls4.org/about/partners/team/ |
| Acknowledgement | https://ls4.org/about/acknowledgements/ |
| Science (landing) | https://ls4.org/science/ |
| Multi-Messenger Astronomy | https://ls4.org/science/multi-messenger-astronomy/ |
| Cosmology | https://ls4.org/science/cosmology/ |
| Massive Black Holes | https://ls4.org/science/massive-black-holes/ |
| Galactic Variables and Transients | https://ls4.org/science/galactic-variables-and-transients/ |
| Physics of SNe & Extragalactic Transients | https://ls4.org/science/physics-of-supernovae-and-extragalactic-transients/ |
| Survey (landing) | https://ls4.org/survey/ |
| Public Survey | https://ls4.org/survey/public-survey/ |
| Partnership Survey | https://ls4.org/survey/partnership-survey/ |
| Pipeline and Alerts | https://ls4.org/survey/pipeline-and-alerts/ |
| News | https://ls4.org/news/ |
| Northwestern-hosted mirror | https://sites.northwestern.edu/ls4/ |

### 2.2 The survey paper (the source of truth for updated content)
- **Miller, A. A., et al. (78 authors) 2025, "The La Silla Schmidt Southern Survey"**, *Publications of the Astronomical Society of the Pacific* 137(9), 094204.
- DOI: `10.1088/1538-3873/ae02c5` — https://doi.org/10.1088/1538-3873/ae02c5
- arXiv: `2503.14579` (submitted 18 March 2025) — https://arxiv.org/abs/2503.14579 (HTML version: https://arxiv.org/html/2503.14579)
- Licence: CC BY 4.0. Figures may be reused **with credit** ("Figure N from Miller et al. 2025, PASP 137, 094204, CC BY 4.0").

**Rule for Claude Code:** When the current site and the paper disagree, use the paper and add the item to `CONTENT_CHANGES.md` (see §6) so the team can review. Never invent numbers, names, dates or links. Where content is missing, write a visible `TODO(LS4 team): …` placeholder and list it in `CONTENT_CHANGES.md`.

---

## 3. Tech stack and repository

### 3.1 Stack
- **Astro** (latest stable) as a static site generator. It outputs plain HTML, sends no JavaScript by default and has typed **content collections** for Markdown/YAML.
- **Styling:** hand-written CSS with custom properties (design tokens) in `src/styles/`. No UI framework. Tailwind is acceptable only if kept to utility use; prefer plain CSS for long-term maintainability.
- **Fonts:** self-hosted through `@fontsource` (no Google Fonts requests). Typefaces are set in §7.3; do not substitute Inter or other default UI fonts.
- **Images:** Astro `<Image />` / `astro:assets` for responsive AVIF/WebP with width and height set.
- **Search:** *Pagefind* (static, runs after build) — Phase 4.
- **Feeds and SEO:** `@astrojs/rss` for news, `@astrojs/sitemap`, Open Graph and Twitter-card meta, JSON-LD (`Organization`, `ResearchProject`, `ScholarlyArticle` for the paper).
- **Math:** none needed beyond Unicode (deg², ″, σ, Λ). Avoid KaTeX unless a page really needs equations.
- **Quality checks in CI:** `astro check`, Prettier, `lychee` link checker, `pa11y-ci` or `@axe-core/cli` on the built site, Lighthouse CI (budgets in §9).

### 3.2 Repository layout
```
la-silla-schmidt-southern-survey.github.io/
├─ .github/workflows/
│  ├─ deploy.yml          # build + deploy to GitHub Pages on push to main
│  └─ checks.yml          # PR checks: astro check, links, a11y, Lighthouse
├─ public/
│  ├─ CNAME               # contains: ls4.org
│  ├─ favicon.svg, og-default.png, robots.txt
├─ src/
│  ├─ assets/images/      # dome photos, camera photos, paper figures
│  ├─ components/         # see §7.3
│  ├─ content/
│  │  ├─ config.ts        # collection schemas (§8)
│  │  ├─ pages/           # long-form pages as .md/.mdx
│  │  ├─ science/         # one .md per science working group
│  │  ├─ survey/          # LEG, FOOT, SOLE, partnership programs
│  │  ├─ news/            # one .md per post
│  │  ├─ team/            # people.yaml
│  │  ├─ partners/        # institutions.yaml (+ logos)
│  │  ├─ timeline/        # milestones.yaml
│  │  └─ publications/    # publications.yaml
│  ├─ data/specs.yaml     # every instrument/survey number, in one place
│  ├─ layouts/
│  ├─ pages/              # routes
│  └─ styles/
├─ astro.config.mjs
├─ CONTENT_CHANGES.md     # what changed vs the WordPress site, and why
├─ CONTRIBUTING.md        # how to add a news post / person / publication
└─ README.md
```

**Key rule:** every number that appears on more than one page (FOV, pixel scale, depths, cadences, areas, time split) lives once in `src/data/specs.yaml` and is rendered from there. The current site states the same quantities differently on different pages (see §6); one data file prevents that.

---

## 4. Information architecture

### 4.1 New sitemap
```
/                         Home
/about/                   About LS4 (overview + why LS4 / niche)
/about/timeline/          Timeline
/about/telescope-and-camera/   (new name for Technical Specifications)
/about/partners/          Partners (Founding Members, Institutional Collaborators)
/about/team/              Team & governance
/about/acknowledgements/  How to acknowledge / cite LS4
/science/                 Science overview (5 working groups)
/science/massive-black-holes/
/science/stellar-explosions/          (paper: "Physics of Stellar Explosions")
/science/multi-messenger/             (paper: "Multimessenger Astrophysics")
/science/cosmology/
/science/galactic-transients-and-variables/
/survey/                  Survey overview (90% public / 10% partnership)
/survey/public-survey/    LEG, FOOT, SOLE
/survey/partnership-survey/   Deep fields + GW ToO
/survey/rubin-synergy/    NEW: LS4 + Rubin/LSST
/data/                    NEW: For astronomers — alerts, pipeline, data access
/data/pipeline/           (moved from /survey/pipeline-and-alerts/)
/publications/            NEW: survey paper + LS4 papers list
/news/                    News index (+ /news/<slug>/ posts, /rss.xml)
/contact/                 NEW (or footer section): contacts, joining LS4
```

### 4.2 Keep old URLs working
GitHub Pages can't send server-side redirects. Two measures:
1. **Keep old paths where reasonable.** All existing paths listed in §2.1 should still resolve.
2. **For renamed pages**, use Astro's `redirects` option in `astro.config.mjs`. In static output it writes a small HTML page with `<meta http-equiv="refresh">` and a canonical link, which search engines handle well:

| Old path | New path |
|---|---|
| `/about/technical-specifications/` | `/about/telescope-and-camera/` |
| `/about/partners/team/` | `/about/team/` |
| `/science/multi-messenger-astronomy/` | `/science/multi-messenger/` |
| `/science/physics-of-supernovae-and-extragalactic-transients/` | `/science/stellar-explosions/` |
| `/science/galactic-variables-and-transients/` | `/science/galactic-transients-and-variables/` |
| `/survey/pipeline-and-alerts/` | `/data/pipeline/` |

Also add a styled `404.html` that offers search and the main sections.

### 4.3 Main navigation
`About ▾ · Science ▾ · Survey ▾ · For Astronomers · Publications · News` plus a prominent **"Get LS4 alerts"** button. On mobile, use an accessible disclosure menu (button with `aria-expanded`, works without JavaScript through `<details>` as a fallback).

---

## 5. Page-by-page content specification

For each page: **Keep** (current-site content to carry over), **Update/Add** (from the paper), **Layout**.

### 5.1 Home `/`
**Keep:** LS4 is a new time-domain survey that continues the history of wide-field observing on the La Silla Schmidt telescope; upgraded QUEST camera with 32 LBNL deep-depletion CCDs, ~20 deg² field of view; red/near-IR sensitivity; fixed filter layout (half the focal plane in *i*, a quarter each in *g* and *z*); science on timescales from minutes to years; led by the Founding Members, run with the Institutional Collaborators.

**Update/Add:**
- Survey status line: survey starts December 2026, with first public alerts expected the same month (team, 2026-12-06). Word it as "starting" until the team confirms both have happened; then update.
- "Key numbers" strip from `specs.yaml`: 1 m ESO Schmidt · 268 megapixels · 32 CCDs · ~20 deg² · 1″/pixel · 45 s exposures · *g, i, z* · 90% public time.
- One sentence on the Rubin niche, based on the paper: LS4 watches large areas of the southern sky at high cadence and follows bright, nearby transients that saturate Rubin's camera, so the two surveys together cover a transient's rise, peak and fade.
- Featured card for the survey paper (PASP 2025) with "Read the paper" and "Cite" buttons.
- Latest 3 news items.
- Partner logo strip (Founding Members) linking to `/about/partners/`.

**Layout:**
1. **Hero:** full-width photograph of the La Silla Schmidt dome (or a better LS4 photo from the team), with the LS4 logo, "La Silla Schmidt Southern Survey" in bold crimson on a `--paper` panel or on a light scrim, a concrete one-sentence description (what LS4 is and does, not a slogan), and two buttons: "Explore the survey" and "Get alerts".
2. **Key numbers band** on `--brown-dark` with sand text: 1 m ESO Schmidt · 268 MP · 32 CCDs · ~20 deg² · *g, i, z* · 90% public — static, from `specs.yaml`.
3. **What LS4 does:** short text beside the focal-plane diagram or a cadence strip.
4. **Science:** five `ScienceCard`s, each with a real figure or image.
5. **Latest news** (3 cards) and the **survey paper** feature, side by side on desktop.
6. **For astronomers** band: alerts, pipeline, how to cite.
7. **Partners:** logo grid of the Founding Members, link to all partners.

See §7 for what to avoid.

### 5.2 About `/about/`
New overview page. Draw on Introduction of the paper: the place of LS4 among time-domain surveys (OGLE, ASAS-SN, ZTF, ATLAS, YSE, BlackGEM, GOTO…), and the niche: wider area at higher cadence than LSST and monitoring of bright transients. Mention the **five-year lease of the ESO Schmidt** from ESO with operations funded by the partnership (paper, collaboration section). Link to the sub-pages.

### 5.3 Timeline `/about/timeline/`
**Keep (current-site milestones, with changes from the team, 2026-12-06):** the current site's "First light, Nov 2024", "Survey begins, Jan 2025" and "First alerts, Feb 2025" are **removed**; the camera shipping date is corrected; the milestones below replace them.
- Mar 2023 — Founding members form the LS4 collaboration
- Jun 2023 — Upgrades to the QUEST camera begin at Yale
- Nov 2024 — Camera ships from Yale to La Silla (confirmed by the team; replaces the current site's "Oct 2024")
- Mar 2025 — Camera installed on the telescope (confirmed by the team; not on the current site)
- Mar 2025 — Survey paper posted to arXiv (2503.14579)
- 2025 — Paper published in PASP 137(9), 094204 (confirm month)
- Jun 2026 — Radio link for data transfer installed (team, 2026-12-06)
- Jul 2026 — Operations paused for 5 months following a historic storm (team, 2026-12-06)
- Dec 2026 — Survey begins (`status: planned` until the team confirms)
- Dec 2026 — First alerts issued to the community (team says "likely" this month; `status: planned` until confirmed)

- `TODO(LS4 team)`: milestones after Dec 2026 (e.g. reference-building phase, first papers/discoveries, alert-stream changes), and any reference-building phase before the survey proper.

**Layout:** vertical timeline component, data from `timeline/milestones.yaml`, past items marked done, future items marked planned.

### 5.4 Telescope & Camera `/about/telescope-and-camera/`
**Keep:** 1 m La Silla Schmidt; upgraded QUEST camera, 268 MP, 32 LBNL deep-depletion CCDs; ~20 deg² FOV; 1″/pixel; 45 s exposures; fixed filter tray with one filter per quadrant (*g, i, i, z*); colour from dithering; light curves in *g, i, z*; depth table.

**Update/Add (paper §2):**
- CCDs are 2k×4k fully depleted devices originally built for DECam but never installed.
- Larger étendue than any other 1 m-class survey except Kepler and ZTF (reuse **Figure 1**, with credit).
- No filter wheel fits, so four fixed filters sit in the beam, one per quadrant; filters made by Asahi Spectra to the LSSTCam design; ~2% of pixels lost at the filter joints.
- Readout ~17 s (dual-amplifier mode, losing 4 of 64 amplifiers ≈ 6% of the FOV) or ~34 s (single-amplifier). Current site says "45 s + 15 s readout and slew" → reconcile (§6).
- **Depth:** paper gives 5σ limits in a standard 45 s exposure of *g* ≈ 21.5, *i* ≈ 20.9, *z* ≈ 20.3 mag (AB). The current site has a dark/bright-time table (dark: 21.5 / 21 / 20.25; bright: 20.9 / 20.75 / 20.25). Show the paper values as the headline and keep the dark/bright table only if the team confirms it.
- Detailed camera paper: Lin et al. (in prep.) → `TODO` link when published.

**Layout:** spec table (from `specs.yaml`) + an **interactive SVG of the focal plane** (recreate paper Figure 2: 32 CCDs, quadrants coloured by filter, hover/focus shows CCD and filter; plain SVG + CSS, keyboard accessible, with a text alternative). Photos of the camera and dome if available.

### 5.5 Partners `/about/partners/`
**Keep:**
- Founding Members (9): Bar-Ilan University; Fermi National Accelerator Laboratory; Lawrence Berkeley National Laboratory; Millennium Institute of Astrophysics; Northwestern University; Tel Aviv University; University of California, Berkeley; University of Portsmouth; Yale University.
- Institutional Collaborators (10): DESY; IN2P3; Lancaster University; Ruhr-Universität Bochum; Stockholm University; Trinity College Dublin; University of Southampton; Institute of Space Sciences (ICE-CSIC); University of Birmingham; Queen's University Belfast.
- Roles: Founding Members manage and run the project; Institutional Collaborators contribute to operations and guide the public survey. Researchers from 20+ institutions.

**Add:** logo grid (logos supplied by the team, `TODO`), link to each institution, and a short "Joining LS4" note (`TODO(LS4 team)`: membership process/contact).

### 5.6 Team `/about/team/`
**Keep:** Director — Dr. Adam Miller (Northwestern; also on the Executive Council). Project Scientist & Deputy Director — Dr. Peter Nugent (LBNL). Executive Council, one representative per Founding Member: Bar-Ilan (Dr. Maayane Soumagnac — **check spelling, see §12**), Fermilab (Dr. Ken Herner), LBNL (Dr. Greg Aldering), Millennium Institute (Dr. Giuliano Pignata), Northwestern (Dr. Adam Miller), Tel Aviv (Dr. Iair Arcavi), UC Berkeley (Dr. Joshua Bloom), Portsmouth (Dr. Thomas Collett), Yale (Dr. Charles Baltay).

**Add:**
- **Science Working Groups** with chairs (`TODO(LS4 team)`: chair names) — the five SWGs from the paper.
- Optional: full member list generated from `people.yaml` (name, institution, role, optional ORCID/website, optional photo). Show initials avatars when no photo is supplied; never pull photos from elsewhere.
- Do **not** update titles beyond what the team confirms (e.g. Adam Miller's title on the current site may be out of date).

### 5.7 Acknowledgements `/about/acknowledgements/`
**Keep:** the standard acknowledgement paragraph and the two lists (Founding Members for major funding; collaborators for project operations).
**Update:** use the survey's correct name, **La Silla Schmidt Southern Survey**, in the acknowledgement text (the current page has a wrong variant of the name; do not reproduce it). Also correct "Millenium" to "Millennium". Log both corrections in `CONTENT_CHANGES.md`, and have the team confirm the final acknowledgement paragraph, because it is copied into papers.
**Add:** "How to cite LS4" box with the paper reference, a **copy BibTeX** button (BibTeX stored in `publications.yaml`), and a copy button for the acknowledgement text.

### 5.8 Science overview `/science/`
Five working groups as `ScienceCard`s (real figure or image, name, two-line summary, link) — no icons. **Rename to match the paper (§4 of the paper):** Massive Black Holes; Physics of Stellar Explosions; Multimessenger Astrophysics; Cosmology; Galactic Transients and Variables. (Current site names: "Physics of Supernovae and Extragalactic Transients", "Cosmology with Supernovae", "Multi-Messenger Astronomy", "Galactic Variables and Transients".)

Each science page should follow one template: **Why it matters → What LS4 brings → Key goals (list) → Relevant survey programs (links to LEG/FOOT/SOLE/ToO) → Figure from the paper (with credit) → Working-group contact (`TODO`)**.

### 5.9 Massive Black Holes `/science/massive-black-holes/`
**Keep:** thousands of deg² to *g* ≈ 21; ~20 TDEs per year expected; *g+i* / *i+z* pairs to pick TDE candidates for southern spectroscopic follow-up; baseline of prior observations to rule out earlier AGN variability for bright Rubin TDEs.
**Add (paper §5):** jetted TDEs (early synchrotron emission in *i*/*z*; Figure 5 top, based on AT 2022cmc); TDE demographics in dwarf galaxies and black-hole seeding; physics of optical emission (reprocessing vs stream shocks); early bumps and late plateaus; host galaxies (post-starburst/E+A); AGN variability (changing-look AGN, turn-ons, binary-MBH periodicity); other nuclear transients (ANTs, Bowen fluorescence flares; Figure 5 bottom); classification partners (4MOST ChANGES/TiDES, SoXS, SDSS-V, DESI, LCO).

### 5.10 Physics of Stellar Explosions `/science/stellar-explosions/`
**Keep:** context that surveys now find >20,000 transients a year (2023) and Rubin will raise this; *g+i+z* survey covering ~9,000 deg²/night to ~21 mag (**reconcile with LEG/FOOT areas, §6**); goals: young transients, rare local transients, black-hole-driven/exotic transients, red transients.
**Add (paper §6):** infant core-collapse SNe found within ~48 h of first light by FOOT, with automated follow-up (BTSbot-style) and flash spectroscopy; mass loss of stripped-envelope SNe; engine-driven transients (FBOTs, orphan GRB afterglows); superluminous SNe; early SNe Ia; red and dust-obscured explosions (*g − i* ≳ 1 mag); Ca-strong transients; spectroscopic classification by 4MOST-TiDES; gravitationally lensed SNe. Figure 6 (automated vs human follow-up latency) with credit.

### 5.11 Multimessenger Astrophysics `/science/multi-messenger/`
**Keep:** wide field + southern site + red sensitivity; mapping the variable sky to remove background variability when searching for GW/neutrino counterparts; scanning low-extinction regions for poorly localised events; fields observed twice per night in *g+i* or *i+z*; >5,000 deg² per night (**reconcile**).
**Add (paper §7):** GW170817 as the model case; LS4's aim to be the main southern engine for GW counterparts; ToO focus on GW and short-GRB events within ~200 Mpc; goals (kilonova sample, early kilonova emission, first NS–BH counterpart, BH–BH counterparts, standard-siren H₀, short-GRB origins, lensed-GW tests); kilonova detectability (Figure 7); neutrino sources (IceCube alerts, NGC 1068, TXS 0506+056, accretion flares); announcement channels (GCN, TNS/AstroNotes, ATel). `TODO(LS4 team)`: current LVK observing-run status — **don't copy the paper's planned O4/O5 dates as fact**.

### 5.12 Cosmology `/science/cosmology/`
**Keep:** SNe Ia and lensed SNe for dark energy, growth of structure (tests of GR) and H₀; calibration to Roman-level precision (NASA grant; NIST group; Chris Stubbs' group); goals: anchor the Hubble diagram, peculiar velocities with DESI/4MOST, strongly lensed SNe, nearby SNe for Cepheid/TRGB H₀, improve Rubin sampling.
**Update (paper §8):**
- Current site: ≥800 unbiased SNe Ia for the Hubble-diagram anchor and 5,000 for growth; ~20,000 deg² with 2-day *i* / 4-day *g,z* cadence. Paper: ~4,000 well-calibrated low-*z* southern SNe Ia as an anchor, ~4,000 SNe Ia to *z* ≈ 0.1 for peculiar velocities with projected fσ₈ uncertainties; survey design is now LEG/FOOT. **Use the paper's numbers** and log the change.
- Add: context on recent SN+CMB+BAO hints of evolving dark energy and the Hubble tension (one short paragraph, neutral); SN Ia standardisation systematics (host mass step, dust); SN II-P distances; throughput calibration (PANDORA, white-dwarf standards, cross-calibration with Rubin); lensed SNe (~0.2/yr expected for LS4 at *i* = 20.5).

### 5.13 Galactic Transients and Variables `/science/galactic-transients-and-variables/`
**Keep:** Galactic bulge and plane; stars, gas, dust, compact objects, planets, inner-Galaxy structure; >1,000 deg² of the plane observed nightly; microlensing, variable-star census, rare binaries with black holes/white dwarfs/neutron stars, Galactic novae and SNe.
**Add (paper §9 + SOLE):** photometric and astrometric microlensing and isolated black-hole candidates; short-period binaries, AM CVn stars, LISA verification binaries, X-ray binary counterparts; RR Lyrae as halo probes. Link to SOLE.

### 5.14 Survey overview `/survey/`
Big visual split: **90% public survey / 10% partnership survey**, then cards for LEG, FOOT, SOLE, Deep Fields, GW ToO, and a link to Rubin synergy. Observing strategy set by the LS4 collaboration council with the science working groups (current site).

### 5.15 Public Survey `/survey/public-survey/` — **largest content change**
The current site describes three components (wide extragalactic 3-day; narrow extragalactic 1-day; Galactic plane **2-day**). Replace with the paper's named programs (§3.1). Extragalactic fields are at |*b*| ≥ 10°; all public data processed automatically and sent to brokers.

| Program | Share of public time | Area | Cadence | Notes |
|---|---|---|---|---|
| **LEG** — Long-cadence ExtraGalactic | ~50% | ~7,000 deg² (average) | 3 days, *g, i, z* | Two visits/night ≥ ~30 min apart to reject Solar System objects; filter pairs alternate *g+i* / *i+z* by shifting half a FOV (ZTF-style); covers LSST high- and low-season fields |
| **FOOT** — Fast Observations of Optical Transients | ~25% | ~1,200 deg² | 1 day; *i* every night, *g*/*z* alternating | In LSST WFD low-season fields; catch transients within ~1–2 days of explosion |
| **SOLE** — Stellar Oscillations, Lensing, and Eruptions | ~25% | ~1,200 deg² | ~1 day in *i*, cycling *g*/*z* | Galactic plane (−72° ≲ *l* ≲ 36°, \|*b*\| ≲ 4°) and bulge (\|*l*\| ≲ 20°, \|*b*\| ≲ 8°) |

Alerts: every >5σ difference-imaging detection, public, AVRO format (current site) — see `/data/`.
**Layout:** three `ProgramCard`s, each with a `FactPanel` and a small cadence diagram (filter pattern over a week as coloured dots, from `specs.yaml`). **Phase 4 option:** an all-sky footprint map (Aitoff/Mollweide SVG, Galactic plane and LS4 program regions), only if the team supplies footprint files; don't guess the footprints.

### 5.16 Partnership Survey `/survey/partnership-survey/`
**Keep:** 10% of time for the partnership; scheduled by internal priorities; data released publicly after a proprietary period; GW ToO follow-up and ultra-deep drilling of a few fields.
**Add (paper §3.2):**
- Proprietary period **~30 days** for alerts.
- Allocation by internal proposal process; may change.
- **Deep fields:** Euclid Deep Field South (~23 deg²) and Euclid Deep Field Fornax (~210 deg²) at ≥1-day cadence (LS4 measures bright transients that saturate Euclid near 17.8 mag); a 204 deg² ULTRASAT field near the south ecliptic pole at 1-day cadence when visible.
- **GW ToO triggers** (all three): LS4 search area < 1,000 deg²; P(NS) > 0.1; false-alarm rate < 1 per year. Candidates announced via GCN and TNS.

### 5.17 Rubin synergy `/survey/rubin-synergy/` (new)
From paper §3.3–3.4: LSSTCam saturates near *r* ≈ 17.5 mag, so LS4 follows bright transients; Rubin's rolling cadence (~125 visits/yr in high season vs ~25 in low season) and why FOOT targets low-season fields; Figure 3 (simulated SN Ia at *z* = 0.01 — LS4 covers rise and peak, LSST gives deep pre-explosion limits and the late decline); multi-resolution scene modelling across LS4, Rubin and Euclid with Scarlet2 (Figure 4, lensed SN). This is the clearest "why LS4" story; link it from Home.

### 5.18 For Astronomers `/data/` (new) and `/data/pipeline/`
**Keep (pipeline page):** LBNL runs the discovery pipeline on NERSC; images move from La Silla to LBNL; candidates found with **SeeChange** (open source: https://github.com/c3-time-domain/SeeChange); alerts for all >5σ sources; AVRO packets.
**Add (paper §2.2):** near-real-time processing (conductor on NERSC Spin, per-CCD parallel jobs); steps (preprocessing, extraction, PSF, astrometric/photometric calibration to Gaia DR3, reference subtraction with ZOGY or Alard–Lupton); real/bogus score 0–1 from RBbot; alert contents (seeing, limiting mag, flux, score, 51×51-pixel cutouts, prior detections) with a schema simplified from the LSST alert schema; distribution via **SCiMMA** upstream of brokers, multiple Kafka endpoints; full provenance tracking. A simple pipeline flow diagram (SVG): Telescope → transfer → NERSC → SeeChange → RBbot → SCiMMA → brokers → community.
**"How to get LS4 alerts" (top of `/data/`):** `TODO(LS4 team)`: which brokers carry LS4 today, stream/topic names, schema documentation link, any image/data release plans, and a contact address. **Don't list brokers that the team hasn't confirmed.**

### 5.19 Publications `/publications/` (new)
- Featured: the survey paper (authors truncated to "A. A. Miller et al." with expandable full list), journal reference, DOI, arXiv, ADS link, BibTeX copy button.
- List of LS4 papers from `publications.yaml` (title, authors, year, journal, DOI/arXiv, tags by science group). Start with the survey paper; `TODO(LS4 team)` for others. Optional Phase 4: a script that refreshes the list from an ADS library (needs an ADS token in GitHub Secrets — ask before adding).

### 5.20 News `/news/`
**Keep:** the existing post "First light images from LS4 are expected in the near future!" (Feb 2024; Yale finished assembling the camera, electronics in testing). Keep its original date.
**Add as draft posts (`draft: true`) for the team to approve**, each built only from facts already in this plan: Camera ships from Yale to La Silla (Nov 2024); Camera installed on the telescope (Mar 2025); Survey begins (Dec 2026, only once the team confirms); First public alerts (only once the team confirms); Survey paper on arXiv (Mar 2025) and published in PASP. The current news page has had no posts since Feb 2024, which makes the project look inactive; these posts fix that once approved.
**Layout:** card grid with date, title, summary, optional image; tag filter; RSS at `/rss.xml`.

### 5.21 Footer (all pages)
LS4 logo, short description, quick links, "Cite LS4", contact, GitHub repo link, link to the Northwestern page if the team wants to keep it, "Site source on GitHub — corrections welcome". Remove the WordPress/theme credits.

---

## 6. Inconsistencies to fix (write these into `CONTENT_CHANGES.md`)

| # | Where | Current site | Paper / proposed | Action |
|---|---|---|---|---|
| 1 | Public Survey | Wide 3-day / narrow 1-day / Galactic **2-day** | LEG 3-day, FOOT 1-day, SOLE **~1-day** with areas and time shares | Replace with paper |
| 2 | Tech specs depth | *i* ≈ 21, *z* ≈ 20.25 (dark) | *i* ≈ 20.9, *z* ≈ 20.3 (45 s) | Use paper; ask team about dark/bright table |
| 3 | Overhead | 15 s readout + slew | Readout ~17 s (dual-amp) | Ask team; show readout from paper |
| 4 | Nightly area | >10,000 deg² (specs), ~9,000 (SNe page), >5,000 twice nightly (MMA page) | — | Pick one definition in `specs.yaml`, team to confirm |
| 5 | Cosmology | ≥800 SNe Ia anchor; 5,000 for growth; ~20,000 deg², 2-/4-day cadence | ~4,000 SNe Ia anchor; ~4,000 to *z* ≈ 0.1 for velocities; LEG/FOOT design | Use paper |
| 6 | SWG names | Site names (see §5.8) | Paper names | Use paper |
| 7 | Acknowledgement | Wrong variant of the survey name; "Millenium" | "La Silla Schmidt Southern Survey" (confirmed correct name); "Millennium" | Correct both; team confirms the final paragraph |
| 8 | Partnership | "initial proprietary period" | ~30 days; Euclid/ULTRASAT fields; ToO criteria | Add from paper |
| 9 | Alerts | AVRO; brokers not named | Via SCiMMA to brokers, LSST-based schema | Add; broker list from team |
| 10 | News | Last post Feb 2024 | — | Add draft posts (§5.20) |
| 11 | Team | EC member name spelling at Bar-Ilan; titles may be out of date | — | Team to confirm |

---

## 7. Design direction (binding)

LS4 is a **scientific collaboration**, and the site should feel like the home of an active project: confident, visual, current, and easy to navigate for three audiences — astronomers who want alerts and data, collaboration members, and students and the public. It should look designed for LS4 specifically, not built from a template and not like a journal article. It keeps the identity of the current site and the LS4 logo: **a light orange-brown (sandstone) background, bold crimson headings and dark brown body text.**

Good reference points for tone (for feel only, do not copy): the websites of large collaborations and observatories such as Rubin Observatory, DESI and LIGO — strong photography, clear sections, news up front, an obvious path for scientists who need data.

### 7.1 Principles
1. **Show the project.** The telescope, the camera, the people, the sky and the results are the visuals. Photography and LS4's own diagrams do the work that generic graphics do on template sites.
2. **Clear paths for each audience.** From the home page, one click to: the survey and its science; "For astronomers" (alerts, pipeline, citing LS4); the team and partners; news.
3. **Alive.** News, timeline and publications are prominent so the project visibly moves.
4. **Specific beats generic.** Real numbers, names and images, never slogans, stock art or filler.
5. **Warm identity, used with confidence.** Sandstone, crimson and brown in bold full-width sections, not timidly.

### 7.2 Colour — taken from the logo
**Step 1 (Phase 0b, before any page):** write `scripts/extract-palette.mjs` (e.g. with `sharp` or `node-vibrant`) that samples the logo in `reference/` (see §0.2 for fallbacks if it is missing) and prints its dominant colours as hex. Compare with the current site's screenshots. Use the logo's own crimson and brown values for the tokens below; the hex values here are **provisional starting points** to be replaced by the sampled ones, keeping the same roles and contrast targets.

| Token | Role | Provisional | Contrast vs `--sand` |
|---|---|---|---|
| `--sand` | Page background (light orange-brown) | `#F1DFC6` | — |
| `--paper` | Lighter surfaces: cards, panels, the header bar | `#F9F1E4` | — |
| `--band` | Alternate full-width section background | `#E6CBA6` | — |
| `--crimson` | Bold headings, site title, primary buttons, active nav, accents | `#9B1B30` | 6.2:1 |
| `--crimson-deep` | Link text, hover/active states | `#7E1626` | ≥ 7:1 |
| `--brown-dark` | Body text; also background of the footer and of one or two feature bands (with `--sand` text) | `#3A2418` | 11.2:1 |
| `--ink-muted` | Dates, captions, metadata | `#6A4A35` | 6.1:1 |
| `--rule` | Borders and dividers (decorative only) | `#B8946A` | 2.2:1, not for text |

Filter colours (*g*, *i*, *z*) for diagrams, cadence strips and the focal plane, chosen to sit inside the warm palette and stay distinct from the crimson: *g* `#2F6A55` (deep green), *i* `#A8571A` (burnt orange), *z* `#5E2A4F` (plum). Used for marks and fills, always with a text label; *i* is below 4.5:1, so never for text.

Rules: body text is `--brown-dark` on light backgrounds; reversed sections use `--sand` text on `--brown-dark` (or on `--crimson` for a single call-to-action band). No pure white or pure black, no framework greys. Any new colour becomes a token and passes WCAG AA (4.5:1 text, 3:1 large text and graphics). Add an automated contrast test over the token pairs.

### 7.3 Typography
- **Headings:** bold and confident in `--crimson`. Produce two options in the style guide and let the team pick:
  - **A (default):** a strong sans with some character, e.g. *Archivo* or *Source Sans 3* at 700–800 weight, slightly tight letter-spacing at large sizes.
  - **B:** a bold modern serif, e.g. *Source Serif 4* 700, for a warmer, more institutional feel.
- **Body and UI:** *Source Sans 3* in `--brown-dark`, 17–18 px, line-height ~1.55.
- **Numbers:** tabular figures (or *IBM Plex Mono*) in fact panels and spec tables.
- Correct scientific notation everywhere: real minus signs (−), en dashes in ranges, ″ for arcsec, deg², italic filter names (*g*, *i*, *z*), σ. A small remark/rehype step or `<Unit>` component keeps this consistent.

### 7.4 Layout
- Full-width sections that alternate between `--sand`, `--band`, `--paper` and an occasional `--brown-dark` band; content inside a max width of ~1200 px. Long text pages (science, survey) keep a comfortable ~720 px text column with figures and fact panels alongside.
- **Header:** `--paper` bar with the LS4 logo and wordmark, main navigation with dropdowns, and a crimson **"Get alerts"** button. May stick to the top on scroll, solid colour (no blur/transparency).
- **Page headers for inner pages:** a band with the page title in crimson, a one-line summary, breadcrumbs, and where suitable a relevant photo or diagram.
- **Cards** are fine for news, science areas, survey programmes, people and publications: `--paper` fill, 1 px `--rule` border, ~6 px radius, flat or a single soft shadow, a real image or diagram at the top where one exists. Hover: border/underline colour change, no lift or tilt.
- **Fact panels:** compact boxes of key numbers (e.g. on survey programme pages: area, cadence, filters, share of time) from `specs.yaml`, styled in the palette.
- Spec tables: clean rows, clear header row, right-aligned numbers, subtle row dividers.
- Buttons: crimson solid primary with light text; secondary outlined in crimson; ~6 px radius.
- Links in body text underlined in crimson.
- Diagrams (focal plane, cadence strips, pipeline flow, timeline) are custom SVGs in the palette and are a signature of the site — clean, bold, readable on phones.
- Motion: subtle transitions on hover/focus and menus only. Respect `prefers-reduced-motion`.

### 7.5 Imagery
- Real LS4 material: the Schmidt dome and camera photos from the current site (download originals, keep credits); paper figures (credit "Miller et al. 2025, PASP 137, 094204, CC BY 4.0"); team-supplied photos (`TODO(LS4 team)`: camera installation, first-light image, LS4 discoveries, collaboration meeting group photo, La Silla site).
- The home page and section headers should be image-led; ask the team for 4–6 good photographs early, as they matter more than any styling.
- Photos shown at natural colour. A light scrim is allowed only where text sits on a photo and is needed for contrast; no colour washes, duotones or gradients for effect.
- Astronomical images from public archives (ESO, NOIRLab) only with a clear licence and credit. No stock or AI-generated images.

### 7.6 What to avoid (the "vibe-coded / AI-generated" look)
- Gradient backgrounds or text, glowing blobs, "aurora" meshes, animated starfields or particles.
- Purple/indigo/neon tech palettes, glassmorphism, frosted or translucent panels.
- A slogan hero ("Exploring the dynamic universe") with no real content; every home-page line must say something concrete about LS4.
- Rows of identical cards with an icon in a coloured circle; generic icon sets or emoji used as decoration (small functional icons — external link, download, menu — are fine).
- Very large rounded corners, heavy shadows, hover lift/tilt, scroll-triggered fade/slide animations, animated counters.
- Template filler: testimonial blocks, "Trusted by" bars, newsletter pop-ups, cookie banners (no cookies are set).
- Default framework looks (Tailwind/shadcn/Bootstrap defaults, default greys, Inter/Roboto, default buttons).
- Marketing copy: "unlock", "unleash", "revolutionize", "cutting-edge", "state-of-the-art", "seamless", "harness the power of", "journey", "delve", "tapestry", "unprecedented", "game-changing", strings of exclamation marks. Write like a collaboration describing its own work: clear, specific, friendly, numbers with units.
- Visible placeholders in production (Lorem ipsum, "Coming soon", fake names).

### 7.7 Design approval checkpoint (Phase 0)
Before building content pages, Claude Code builds **`/styleguide/`** (excluded from sitemap and nav) showing: the sampled palette with contrast ratios, both heading options (§7.3), buttons and links in all states, header and footer, an inner-page header band, a fact panel, a spec table, news/science/person/publication cards, the focal-plane SVG and a cadence strip. It also builds **two Home page mock-ups** with real content, one per heading option. Screenshots of both at 1440 px and 390 px go in the PR. **Stop for approval.** No further pages until the style guide is approved.

Review checklist for each phase PR (Claude Code fills it in):
- [ ] Nothing from §7.6 appears.
- [ ] All colours come from tokens; contrast test passes.
- [ ] Every image is real LS4/paper material with a credit.
- [ ] Copy is specific, with no banned words and no unsupported claims.
- [ ] Pages checked at 390 px, 768 px and 1440 px.
- [ ] Side-by-side with the current ls4.org: the identity (sand, crimson, brown) is recognisably the same; the new page is clearer and more modern.

### 7.8 Later (optional)
A dark theme only after launch, if wanted: deep brown background (`~#21160F`), sand text, lightened crimson headings, re-checked for contrast. No theme toggle at launch.

### 7.9 Components (in `src/components/`)
`Header` (with sticky option), `Nav` (accessible dropdowns, works without JS), `Footer` (on `--brown-dark`), `HomeHero`, `PageHeader`, `FactPanel`, `SpecTable`, `Figure` (image + caption + credit), `ScienceCard`, `ProgramCard`, `CadenceStrip`, `FocalPlane` (SVG), `PipelineDiagram` (SVG), `Timeline`, `PartnerGrid` (logos on `--paper` tiles, names as fallback), `PersonCard`, `PublicationItem`, `NewsCard`, `CallToActionBand`, `CopyButton` (BibTeX/acknowledgement; the only JS island), `Breadcrumbs`, `Callout` (TODOs, dev builds only).

---

## 8. Content model (`src/content/config.ts`, using Zod)

- **news**: `title`, `date`, `summary`, `image?`, `imageAlt?`, `tags[]`, `draft` (default false).
- **science**: `title`, `slug`, `order`, `summary`, `heroFigure?`, `relatedPrograms[]`, `contact?`.
- **survey**: `title`, `code` (LEG/FOOT/SOLE/DEEP/TOO), `shareOfTime`, `areaDeg2`, `cadence`, `filters[]`, `summary`.
- **team** (`people.yaml`): `name`, `role`, `institution`, `group` (leadership/ec/swg-chair/member), `orcid?`, `url?`, `photo?`.
- **partners** (`institutions.yaml`): `name`, `tier` (founding/collaborator), `url`, `logo?`, `country`.
- **timeline** (`milestones.yaml`): `date` (YYYY-MM), `title`, `detail?`, `status` (done/planned).
- **publications** (`publications.yaml`): `title`, `authorsShort`, `authorsFull?`, `year`, `journal?`, `doi?`, `arxiv?`, `ads?`, `bibtex`, `tags[]`, `featured`.
- **specs** (`src/data/specs.yaml`): telescope, camera, filters, depths, exposure, readout, programs, time split — each value with a `source` field ("paper §2.1" / "ls4.org").

Schema validation must fail the build on missing required fields so mistakes are caught in CI.

---

## 9. Performance, accessibility, SEO

- Ship zero client JS except `CopyButton` and the focal-plane tooltip (all small, `client:visible`/`client:idle`).
- Lighthouse CI budgets: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100 on Home, Public Survey, a science page and News.
- Images: responsive `srcset`, lazy-load below the fold, explicit dimensions (no layout shift), hero preloaded.
- Accessibility: skip link, landmarks, visible focus, heading order, alt text for every figure (describe what the figure shows), SVG diagrams with `<title>`/`<desc>` and a text equivalent, colour never the only carrier of meaning (filter colours always paired with *g/i/z* labels).
- SEO: unique `<title>` and meta description per page, canonical URLs on `https://ls4.org`, Open Graph image per section, `sitemap.xml`, `robots.txt`, JSON-LD.
- No third-party trackers by default. If analytics are wanted, ask the team; suggest a privacy-friendly option.

---

## 10. Deployment on GitHub Pages

1. **Repo:** `la-silla-schmidt-southern-survey/la-silla-schmidt-southern-survey.github.io` (https://github.com/la-silla-schmidt-southern-survey/la-silla-schmidt-southern-survey.github.io). Naming the repo `<org>.github.io` makes it the organisation's main Pages site, served from the root path, so no `base` path is ever needed. Default branch `main`, branch protection with PR checks.
2. **Pages settings:** *Settings → Pages → Source: GitHub Actions*.
3. **`deploy.yml`:** on push to `main` and `workflow_dispatch`: checkout → `withastro/action` (build, uploads the Pages artifact) → `actions/deploy-pages`. Permissions: `contents: read`, `pages: write`, `id-token: write`. Concurrency group `pages`.
4. **`checks.yml`:** on pull requests: install, `astro check`, build, Pagefind index, `lychee` on `dist/`, axe/pa11y on key pages, the palette contrast test (§7.2), Lighthouse CI. Optionally a preview deploy per PR — ask first.
5. **Custom domain:** `public/CNAME` contains `ls4.org`; `site: 'https://ls4.org'` and no `base` in `astro.config.mjs`. Until DNS moves, the site is live for testing at `https://la-silla-schmidt-southern-survey.github.io/` (no `base` needed). Once the custom domain is set, GitHub redirects that address to `https://ls4.org`.

### 10.1 Domain: ls4.org is registered with Cloudflare
Domains bought through Cloudflare Registrar must use Cloudflare's DNS, so the switch happens in the Cloudflare dashboard (*ls4.org → DNS → Records*). Claude Code cannot do this; it writes the steps into `docs/DNS-CUTOVER.md` for the account owner, using these instructions:

1. **Before changing anything:** export or screenshot the current DNS records (they point at Northwestern's WordPress hosting today). Keep any `MX`/`TXT` records for email or verification untouched.
2. **Verify the domain on GitHub first** (stops anyone else claiming it): GitHub organisation *Settings → Pages → Add a domain* gives a `TXT` record named `_github-pages-challenge-la-silla-schmidt-southern-survey`; add it in Cloudflare, then click *Verify*.
3. **Replace the web records** for the apex `ls4.org`:
   - `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` → `CNAME` to `la-silla-schmidt-southern-survey.github.io`
   (Confirm these against GitHub's current "Managing a custom domain for your GitHub Pages site" docs at cut-over time.)
4. **Set these records to "DNS only" (grey cloud), not "Proxied" (orange cloud)**, at least until GitHub has issued its HTTPS certificate. Proxying blocks GitHub's certificate check.
5. In the repo's *Settings → Pages*, enter `ls4.org` as the custom domain, wait for the DNS check to pass and the certificate to be issued, then tick **Enforce HTTPS**.
6. **Optional, after launch:** switching to "Proxied" adds Cloudflare's CDN and lets you use Cloudflare *Redirect Rules* for real 301 redirects of the renamed URLs (§4.2). If you do, set SSL/TLS mode to **Full (strict)** — "Flexible" causes an endless redirect loop with GitHub Pages. GitHub Pages alone is already fast for a static site, so this is not required.
7. Do the switch at a quiet time; Cloudflare DNS changes take effect within minutes. Keep the WordPress site untouched until the new site is checked on `https://ls4.org` and `https://www.ls4.org`, then ask Northwestern IT to remove the domain mapping from the NUsites WordPress site.

### 10.2 After launch
Submit the new sitemap in Google Search Console; check every old URL in §2.1 resolves (script in `scripts/check-legacy-urls.mjs` that runs in CI against the built site).

---

## 11. Build phases (stop for review after each)

**Phase 0 — Setup and design approval.** Split in two so missing software never blocks progress:
- **0a — Files only (no Node needed):** `package.json` with Astro and the dependencies pinned, `astro.config.mjs`, `tsconfig.json`, folder layout (§3.2), design tokens CSS from the provisional palette (§7.2), base layouts, header/footer, CI workflows (`deploy.yml`, `checks.yml`) with Node 22 in CI, `public/CNAME`, README (including the §0.1 install steps), CONTRIBUTING, `.gitignore`, `.nvmrc` containing `22`. Until a `package-lock.json` exists (it can only be generated with npm locally), the workflows must install with `npm install` rather than `npm ci`; switch to `npm ci` in 0b once the lockfile is committed. Commit and push; check the Actions run on GitHub and fix any build error it reports.
- **0b — Needs Node 22 locally:** `npm install`, `npm run build`, reference fallbacks and screenshots (§0.2), palette extraction from the logo and token update (§7.2), fonts, `/styleguide/`, the two Home mock-ups (§7.7), screenshots at 1440 px and 390 px.

*Done when:* the site deploys to `https://la-silla-schmidt-southern-survey.github.io/`, checks pass, and **the team has approved the style guide**. Do not start Phase 1 before approval.

**Phase 1 — Content migration.** Fetch every page in §2.1, convert to Markdown/YAML in the collections, download images. Build all pages with current-site content only (no paper updates yet), same URLs plus the redirects. *Done when:* every old URL works and a side-by-side check shows no content lost.

**Phase 2 — Paper-based updates.** Apply §5 updates and the §6 table, create `specs.yaml`, add new pages (Rubin synergy, For Astronomers, Publications), draft news posts, figures with credits. Write `CONTENT_CHANGES.md` listing every change with its source (paper section or current page) and every `TODO(LS4 team)`. *Done when:* no number on the site differs from `specs.yaml`, and every change is logged.

**Phase 3 — Design polish.** Home hero, key numbers, focal-plane and pipeline SVGs, cadence strips, timeline, mobile nav, 404, print stylesheet. *Done when:* Lighthouse budgets met, a manual keyboard-only walk-through works, and the §7.7 review checklist is fully ticked for every page.

**Phase 4 — Extras (optional, ask first).** Pagefind search, sky footprint map (only with team-supplied footprints), ADS-driven publications list, Open Graph images generated at build time.

**Phase 5 — Launch.** Team review of `CONTENT_CHANGES.md`, resolve TODOs, DNS cut-over in Cloudflare (§10.1), legacy-URL check, Search Console.

---

## 12. Open questions for the LS4 team (blockers are marked ★)

1. ★ Final acknowledgement paragraph for papers (the survey name is settled as La Silla Schmidt Southern Survey; only the rest of the wording needs confirming).
2. ★ Which alert brokers carry LS4 alerts now, stream/topic names, schema docs, and a public contact for data questions.
3. ★ Confirm current depth, readout/overhead and nightly-area numbers for `specs.yaml` (§6 rows 2–4).
4. ★ Who has access to the Cloudflare account that holds ls4.org (needed for §10.1). (GitHub: the `la-silla-schmidt-southern-survey` organisation is set up; make sure at least two team members are owners.)
4a. ★ The original LS4 logo file (vector if possible) for colour sampling, and approval of the style guide (§7.7).
5. Spelling of the Bar-Ilan Executive Council member's name and current titles for all listed people; SWG chairs.
6. Milestones and news since March 2025 (reference phase, notable discoveries, data releases), and confirmation that the survey has started and alerts are flowing.
7. Logos (vector) for all partners and an SVG of the LS4 logo; photo credits for dome/camera images.
8. Whether the Northwestern-hosted page (sites.northwestern.edu/ls4) should be retired, redirected or linked.
9. Whether to add a joining/membership page, and whether analytics are wanted.
10. Current status of the LVK observing run and any LS4 ToO results to mention (don't use the paper's planned dates as fact).

---

## 13. Standing instructions for Claude Code

- Work phase by phase; open a PR per phase with a summary and screenshots (desktop + mobile) of changed pages.
- **Survey name:** always "La Silla Schmidt Southern Survey" (short form "LS4"). This is the confirmed correct name. Do not carry over any other variant from the current site; search the migrated content for wrong variants and fix them.
- Treat the paper and the current site as the only content sources. No invented facts, people, quotes, brokers, numbers or links. Unknowns become `TODO(LS4 team): …` and go in `CONTENT_CHANGES.md`.
- Write web copy in your own words for a broad audience (students, public, astronomers); keep technical detail in tables and "For astronomers" boxes. Don't paste long passages from the paper; summarise and link to it.
- Credit every reused figure (paper figure number, citation, CC BY 4.0).
- Keep content editable by non-developers: no content hard-coded in components; document every content type in `CONTRIBUTING.md` with a copy-paste example.
- Run `npm run build`, `astro check`, link and accessibility checks before every commit that touches content or layout.
- Follow §7 exactly. If a design choice is not covered there, choose the plainer option that matches the sand/crimson/brown identity, and note the choice in the PR. Never reach for a framework's default look or a pre-made template/theme.
- Before each PR, look at your own screenshots and ask: "Would a reader guess this was generated?" If yes, find the generic element (usually from §7.6) and replace it with LS4-specific content.
