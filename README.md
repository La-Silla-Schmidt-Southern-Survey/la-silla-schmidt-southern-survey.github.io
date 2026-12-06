# La Silla Schmidt Southern Survey (LS4) website

Source for the LS4 public website, built with [Astro](https://astro.build) and served by GitHub Pages.
Target domain: https://ls4.org. Test address: https://la-silla-schmidt-southern-survey.github.io/

- `PLAN.md` is the build plan. Work proceeds phase by phase.
- `CONTRIBUTING.md` explains how to edit content.
- `docs/DNS-CUTOVER.md` has the Cloudflare steps for the domain switch.

## Install (once)

- **Node.js 22 LTS or later** (needed to build locally). macOS: `brew install node@22`; Windows: `winget install OpenJS.NodeJS.LTS`; Linux: `nvm install 22`. Check with `node -v`.
- **git**, and optionally the GitHub CLI: `brew install gh`, then `gh auth login`.

## Develop

```
npm install
npm run dev
npm run build
```

## Licence

MIT, see `LICENSE`.
