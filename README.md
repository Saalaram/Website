# Website

The public website for **Aram Architecture** and **Saalaram Solutions**
(React + Vite).

All projects, products, page text, photos and contact details come from the
API ([website-api](https://github.com/Saalaram/website-api)), and are edited
in the [admin portal](https://github.com/Saalaram/admin-portal). If the API
can't be reached, the site shows its built-in text and example projects
(`src/content/`), and its forms tell visitors which number to call.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requests to `/api` go to a local API on port 8080
(website-api: `npm run dev`). To use the live API instead, create
`.env.local` with `VITE_API_PROXY=https://<your domain>`.

## Deploy

The site runs on the VPS together with the API and admin portal: Caddy
serves the built files and forwards `/api` to the API. Setup, backups and
moving servers are described in
[website-api/DEPLOYMENT.md](https://github.com/Saalaram/website-api/blob/main/DEPLOYMENT.md).

Every push to `main` deploys automatically (`.github/workflows/deploy.yml`);
pull requests are checked with a build (`build.yml`).
