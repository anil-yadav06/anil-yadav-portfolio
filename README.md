# Anil Yadav | Data Analytics & BI Portfolio

[Live portfolio](https://anil-yadav-portfolio.anil-yadav.workers.dev/)

Six case studies covering Power BI, Excel, Python, MySQL and an applied AI group capstone. Cloudflare Workers serves the pages, project search endpoint and public résumé download.

## Files to edit

| File or folder | What it contains |
| --- | --- |
| `src/content.js` | Project details, case-study text, metrics, visuals and practical recommendations |
| `src/pages.js` | HTML templates for the home page, case studies and résumé |
| `public/assets/site.css` | Layout, colors, mobile styles and dark theme |
| `public/assets/site.js` | Search, filters and theme controls |
| `public/assets/` | Actual project charts, dashboard images, clearly labeled derived visuals, and social preview |
| `public/resume.pdf` | Public résumé PDF (no private contact details) |
| `src/routes.js` | Worker routes, API, security headers and sitemap |
| `scripts/build.mjs` | Packages source and public assets into a single deployable Worker |

## Run locally

Install Node.js 20 or newer, then from the repository folder:

```sh
npm test
npm run dev
```

Open http://localhost:3000. The tests and dev commands automatically rebuild the worker. Do not edit `dist/worker.js`; it is generated from the source.

## Deploy updates

Commit changes to the `main` branch. Cloudflare Workers Builds runs `npm test` before `npx wrangler deploy`. Check the build status in the Cloudflare dashboard. Your public URL remains the same.

For a manual deployment to YOUR own Cloudflare account: `npm run build`, `npx wrangler login`, then `npx wrangler deploy`. The configuration targets `anil-yadav-portfolio`. Only public project assets are bundled; the linked workbooks and notebooks remain in their project repositories.
