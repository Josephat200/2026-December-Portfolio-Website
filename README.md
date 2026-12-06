# Josphat Omondi — Personal Portfolio

Static personal portfolio website for **Josphat Omondi** (Software Engineering, AI & Machine Learning, Generative AI & LLM Evaluation).

## Structure

- `index.html` — Overview, profile specification, featured work, interactive attachment switcher, capabilities matrix, and academic ledger.
- `projects.html` — Filterable and searchable project catalog with an accessible architecture-notes drawer.
- `experience.html` — Chronological industrial attachment experience (KEMRI CGHR, Safaricom PLC, Cellulant Kenya), full skills matrix, education, and print-ready CV styling.
- `contact.html` — Client-side validated inquiry form composing structured `mailto:` and clipboard-ready messages (no backend database).
- `css/` — Design tokens (`tokens.css`), base typography & print rules (`base.css`), and UI components (`components.css`).
- `js/` — Portfolio data and interactive behaviors (`data.js`, `main.js`, `home.js`, `projects.js`, `contact.js`).
- `server.js` — Optional zero-dependency Node.js static preview server.

## Local Preview

Open `index.html` directly or run the local static preview server:

```bash
npm start
```

## Deploy to Netlify

This repository includes a pre-configured `netlify.toml` for zero-build static deployment:

- **Publish directory**: `.` (root)
- **Build command**: *(leave empty)*
- **Includes**: clean route redirects (`/projects`, `/experience`, `/contact`), custom `404.html`, security headers, and static asset caching.

Connect `https://github.com/Josephat200/2026-December-Portfolio-Website` in Netlify and deploy directly from branch `main`.
