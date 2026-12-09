# Contributing

Content lives in `src/content/` as Markdown and YAML, and numbers live in `src/data/specs.yaml`. Open a pull request against `main`; checks run automatically. Nothing needs HTML for routine updates.

## Add a news post

Create `src/content/news/YYYY-MM-short-title.md`:

```markdown
---
title: The post title
date: 2026-12-15
summary: One sentence shown on the news cards.
image: ../../assets/images/news/photo.jpg # optional, put the file in src/assets/images/news/
imageAlt: Describe what the photo shows. # required if there is an image
tags: [camera]
draft: false # true keeps it off the site until approved
---

The post text, in Markdown.
```

## Add or edit a person (Team page)

Edit `src/content/team/people.yaml`. Groups are `leadership`, `ec` (Executive Council), `swg-chair` and `member`:

```yaml
- id: lastname
  name: Dr. First Last
  role: Executive Council
  institution: "Institution Name, City"
  group: ec
```

## Add a partner institution

Edit `src/content/partners/institutions.yaml`. `tier` is `founding`, `collaborator` or `new-member`:

```yaml
- id: short-id
  name: "Institution Name"
  tier: collaborator
  country: Country
  url: https://example.edu # optional
```

## Add a timeline milestone

Edit `src/content/timeline/milestones.yaml`. `date` is `YYYY-MM`, `status` is `done` or `planned`, and `order` breaks ties within a month:

```yaml
- id: short-id
  date: "2027-01"
  title: What happened
  detail: Optional second line
  status: done
  order: 10
```

## Add a publication

Edit `src/content/publications/publications.yaml` (the entry with `featured: true` is the survey paper shown on the home page):

```yaml
- id: lin2026
  title: Paper title
  authorsShort: A. Author et al.
  year: 2026
  journal: Journal name, volume, page
  doi: 10.xxxx/xxxxx
  arxiv: "2601.00000"
  tags: [camera]
  bibtex: |-
    @article{...}
```

## Add or change a science illustration

Each science page can show an animated illustration (`art:` in its frontmatter: `multi-messenger`, `cosmology`, `massive-black-holes`, `stellar-explosions`, `galactic`). The SVGs are generated: edit `tools/make_art.py` and run `python3 tools/make_art.py`. They are shown on `/styleguide/`.

## Change a survey or instrument number

Edit `src/data/specs.yaml`. Every leaf has a `value` and a `source`. Pages show these values automatically. In Markdown text you can write `{{camera.fov}}` and the value is filled in at build time. A typo in the path fails the build.

## Edit a science page or survey program

Science pages are in `src/content/science/` (one file each; `heroFigure` takes a paper figure with its number). Survey programs (LEG, FOOT, SOLE, deep fields, GW follow-up) are in `src/content/survey/`.

## Reusing figures from the survey paper

Credit every one: "Figure N from Miller et al. 2025, PASP 137, 094204, CC BY 4.0". The `Figure` component adds this line.

## TODOs for the LS4 team

Places that need team input show a dashed "TODO(LS4 team)" box in `npm run dev` only. They never appear on the live site. `CONTENT_CHANGES.md` lists them all.

## Search and the ADS publication list

- **Search** (`/search/`) is built by Pagefind after `astro build` (part of `npm run build`). It indexes the `<main>` of every page that is not `noindex`. It does not work under `npm run dev`; use `npm run build` then `npm run preview`.
- **Publications from ADS:** create an ADS library of LS4 papers, then add the repository secret `ADS_TOKEN` (your ADS API token) and the repository variable `ADS_LIBRARY_ID` (last part of the library URL). The `sync-ads` workflow runs every Monday (or on demand from the Actions tab) and opens a pull request with any new papers. Add science-group `tags` and check titles before merging. Locally: `ADS_TOKEN=... ADS_LIBRARY_ID=... node scripts/sync-ads.mjs --dry-run`.
