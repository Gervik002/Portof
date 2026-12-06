# Nathanael Kawengian — Portfolio

Personal site of **Gervic Nathanael Kawengian** — Machine Learning × Biomedical Engineering.
Sam Ratulangi University · former exchange student at Saga University.

**Live:** https://gervik002.github.io/Portof/

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/index.css`, light & dark)
- Motion (animations) + Lenis (smooth scroll)
- Fonts: Newsreader, Geist, Geist Mono, Noto Serif JP

## Editing content

All text (Indonesian + English), projects, journey and recognition live in
**`src/content.ts`**. Images are in `public/img/` (WebP).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

Every push to `main` builds the site and publishes `dist/` to the `gh-pages`
branch via `.github/workflows/deploy.yml`.

## Photo credits

- Saga University Honjō Campus front gate — Pekachu, CC BY-SA 4.0 (Wikimedia Commons)
- Manado Bay, Manado Tua Island sunrise — Sakurai Midori, CC BY 3.0 (Wikimedia Commons)
- Kyushu Sangyo University — そらみみ, CC BY-SA 4.0 (Wikimedia Commons)

Project figures come from the author's own repositories.
