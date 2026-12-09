# Restyle mapping: our pages to Ved's design

Design source: https://github.com/dev-ved30/ls4-website (MIT, Copyright (c) 2026 Ved Shah). Cloned read-only to `.design-source/ls4-website/` (git-ignored). Screenshots: `docs/restyle/ved/` (his site), `docs/restyle/before/` (ours before the restyle).

| Our page | Ved's page / layout | Components touched | Phase |
|---|---|---|---|
| Site shell (all pages) | `src/layout.html`, `style.css`, `main.js` | Base, Header, Footer, `site.js`, stripes, reveal | R1 |
| `/about/` | `about-*` (page-head + subnav + prose) | PageHeader, Prose (subnav, pager) | R2 |
| `/about/telescope-and-camera/` | `about-technical-specifications.html`, `partials/focal-plane.html` | FocalPlane (our layout, his style and legend), SpecTable, Figure | R2 |
| `/about/timeline/` | `about-timeline.html` (`timeline`) | Timeline | R2 |
| `/about/team/` | `about-team.html` (`profile`, `roster`) | PersonCard | R2 |
| `/about/partners/` | `about-partners.html` (`partner`) | partner list | R2 |
| `/about/acknowledgements/` | `about-acknowledgements.html` (`quote-block`) | CopyButton | R2 |
| `/science/` | `science.html` (numbered `rows`) | ScienceCard replaced by rows, Art | R3 |
| `/science/<slug>/` (5) | `science-*.html`, `partials/art-*.html`, `subnav-science.html` | PageHeader (art), goals list, Figure, pager, Art | R3 |
| `/` | `home.html` | night hero + canvas, ridge, about grid, numbers strip, rows, `entry`, night band, directory | R4 |
| `/survey/`, `/survey/public-survey/`, `/survey/partnership-survey/` | `survey*.html` (`program`, `split-bar`, `depth`) | ProgramCard, FactPanel, CadenceStrip | R5 |
| `/survey/rubin-synergy/` | `survey.html` prose layout | Prose | R5 |
| `/data/`, `/data/pipeline/` | `survey-pipeline-and-alerts.html`, `ls4-2025-team-meeting.html` (`info-rows`) | Prose, PipelineDiagram | R5 |
| `/publications/` | `entry` list style | PublicationItem | R5 |
| `/news/`, `/news/<slug>/` | `news.html` (`entry`, `entry-date`) | NewsCard | R5 |
| `/search/` | none (Pagefind UI overrides) | search page CSS | R5 |
| `/404/` | none | 404 | R5 |
| `/styleguide/` | none (rebuilt) | styleguide | R5 |

Ved's page with no counterpart: `ls4-2025-team-meeting.html` (open question 4 in `RESTYLE_PLAN.md` §11).
