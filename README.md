# Karl Portfolio — Next.js

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

```
app/                   routes only
  (site)/              every page, wrapped in the site layout (header, main, footer)
  layout.tsx           html/body, metadata, providers
  providers.tsx        composes the providers in providers/
providers/             app-wide React providers (theme)
features/<name>/       components for one area: home, experience, case-study, error
components/ui/         design-system primitives (button, section, pill…)
components/layouts/    the site layout and its header and footer
constants/             site config and all page content
types/                 shared content types
hooks/, lib/           shared hooks, utilities and SEO helpers
```

## Customize

- Site details (name, email, links): `constants/site.ts`.
- Page content: `constants/home.ts`, `constants/projects.ts` with `constants/cases.json`, and `constants/experience.json`.
- The portrait is `public/portrait.jpg`; case study screenshots are in `public/projects/`.
- Global styling is in `app/globals.css`.
