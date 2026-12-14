# Qifeng He's Homepage & Blog

Personal academic homepage and blog: InSAR, remote sensing, geohazards, and programming notes.
Live at <https://csuhqf.github.io/>.

Built with [Astro](https://astro.build/) and the [Shirone](https://github.com/LyraVoid/Shirone) theme (MIT).

## Local development

Requires Node.js >= 26.13 and pnpm 11 (`corepack enable`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # output in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Blog posts (one folder per post, images alongside `index.md`) | `src/content/posts/` |
| About page (bio, education, publications, awards) | `src/content/spec/about.md` |
| Projects | `src/data/projects.ts` |
| Photo albums (`info.json` + `cover.jpg` + photos) | `public/images/albums/` |
| Site title, banner, language, theme color | `src/config/siteConfig.ts` |
| Avatar, bio, social links | `src/config/profileConfig.ts` |
| Navigation | `src/config/navBarConfig.ts` |
| Comments (giscus) | `src/config/commentConfig.ts` |

New post: `pnpm new-post <slug>` then edit `src/content/posts/<slug>.md`. Minimal front matter:

```yaml
---
title: Post title
published: 2026-01-01
description: One-line summary.
tags: [InSAR]
category: GNSS
---
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
