# Anil Yadav | Data Analytics & BI Portfolio

[Live portfolio](https://anil-yadav-portfolio.anil-yadav.workers.dev/)

This website brings together six project case studies in Excel, Power BI, SQL, Python, and applied AI. The case studies cover ClipKart sales, employee attrition, telecom churn, Vrinda Store, restaurant analysis, and the LegalMind AI group capstone.

Built as a Cloudflare Worker. It serves the HTML pages, the project search endpoint, dashboard images, and the public résumé PDF. The source has no application dependencies or credentials.

## Run locally

With Node.js 20 or later:

```sh
npm test
npm run dev
```

Open http://localhost:3000. To publish your own copy, use a Cloudflare account you control and deploy with Wrangler. This GitHub repository is for source code; the live site remains hosted on Cloudflare Workers.

Only public portfolio assets are included. The site links to project repositories for workbooks and notebooks; it does not bundle underlying datasets or private résumé files.
