# Portfolio-v3

Abijith’s static Astro portfolio. Use Node.js 22.19 or newer.

## Local development

Run `npm ci` and `npm run dev`. To preview the production output, run
`npm run build` followed by `npm run preview`.

## Cloudflare Workers

Connect this repository in Workers & Pages using Workers Builds.

| Setting | Value |
| --- | --- |
| Worker name | `portfolio-v3` |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Wrangler serves the static files in `dist/`. To check packaging locally
without publishing, run `npm run build` and `npx wrangler deploy --dry-run`.
