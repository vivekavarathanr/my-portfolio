# Viveka Varathan — Portfolio

A single-page React portfolio, designed around the subject's own world:
the site reads like a REST API client — routes as sections (`/summary`,
`/skills`, `/experience`...), HTTP method badges, and a hero panel styled
as a live `GET` request/response.

Built with [Vite](https://vitejs.dev) + React, no backend, no external
services. All content lives in `src/data.js`.

## Edit your content

Everything on the page — name, links, summary, skills, work history,
education — is pulled from one file:

```
src/data.js
```

Edit that file and the whole site updates. No need to touch any component.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy to GitHub Pages

**Option A — GitHub Actions (recommended, zero local steps)**

1. Push this project to a new GitHub repo.
2. In the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
   The included workflow (`.github/workflows/deploy.yml`) builds and
   deploys automatically.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

**Option B — deploy manually with `gh-pages`**

```bash
npm install --save-dev gh-pages
npm run build
npx gh-pages -d dist
```

Then enable Pages in repo settings, source: `gh-pages` branch.

## Deploy elsewhere (Vercel / Netlify)

Both platforms auto-detect Vite. Just point them at this repo:
- Build command: `npm run build`
- Output directory: `dist`

## Project structure

```
src/
  data.js               all resume content (edit this)
  App.jsx               page layout + scroll-spy nav state
  index.css             design tokens (colors, type, spacing)
  hooks/useReveal.js     scroll-in reveal animation
  components/
    Nav.jsx             fixed top nav, route-style links
    Hero.jsx            signature REST-client panel
    Summary.jsx
    Skills.jsx
    Experience.jsx
    Education.jsx
    Contact.jsx
```
