# PrisX AI

The website of PrisX AI, the research lab of PrisX: https://prisx.tech

Next.js 16 (App Router), exported as a static site and served by Cloudflare Workers static assets.

## Commands

```bash
npm install
npm run dev      # local dev server on http://localhost:3000
npm run build    # static export to out/ (also flattens segment prefetch files)
npm run lint
npm run deploy   # build, then upload out/ to the prisx-ai Worker (prisx.tech)
```

`npm run deploy` needs `npx wrangler login` once. To preview a build locally: `npx serve out`.

## Content

- News: add `content/news/<slug>.md` with front matter (`title`, `date`, `category`, `summary`, optional `motif` and `tone`); see `src/lib/news.ts`. It appears on `/news`, its own page, the home page and gets its own social card.
- Commitments: `src/lib/commitments.ts`.
- Every number on the site must trace to a journal entry; see `PRODUCT.md` for the truth rules and `DESIGN.md` for the visual system.

## License

The code is under the [Apache License 2.0](LICENSE). The PrisX names, logos and written content are not; see [NOTICE](NOTICE) for what is excluded.
