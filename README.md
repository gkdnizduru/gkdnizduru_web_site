# Gökdeniz Duru — Portfolio

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Lucide.
English (default) and Turkish, dark (default) and light themes.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Updating content

All text lives in `src/data` and `src/i18n`, separate from the UI. Every visible string is written in both languages as `{ en, tr }`.

| What | File |
| --- | --- |
| Name, email, links, about text, the four pillars | `src/data/profile.ts` |
| Experience timeline | `src/data/experience.ts` (dates as `YYYY-MM`, `end: null` = ongoing) |
| Projects / case studies | `src/data/projects.ts` (`links: []` until a public repo or demo exists) |
| Skills and the evidence each one links to | `src/data/skills.ts` (`p:` project, `e:` experience, `c:` certificate ids) |
| Certificates and education | `src/data/certificates.ts` |
| Leadership & impact tabs | `src/data/impact.ts` |
| Interface strings (buttons, headings) | `src/i18n/ui.ts` |
| Tag / skill-name translations | `src/i18n/glossary.ts` |

### Adding a certificate

1. Put the files in `public/certificates/`: `<slug>.pdf` (original), `<slug>.webp` (readable preview, ~1300px wide) and `<slug>-thumb.webp` (~640px).
2. Add an entry to `certificates` in `src/data/certificates.ts` using `...c('<slug>')`.

### Replacing the CV

Overwrite `public/cv/Gokdeniz_Duru_CV.pdf`.

## Contact form

The site is static and has no server. The form validates input and then opens the visitor’s own email app with the message addressed to `gokdenizduruu@gmail.com` (a `mailto:` link) — it says so under the button. To receive messages directly instead, connect a form service (e.g. Formspree, Web3Forms) or a serverless function and replace the `submit` handler in `src/sections/Contact.tsx`.

## Deploying

`npm run build` produces a fully static `dist/` folder that can be hosted on Vercel, Netlify, Cloudflare Pages or GitHub Pages. Case studies and certificates use URL hashes (`#work/<id>`, `#cert/<id>`), so no server rewrites are needed.

## Structure

```
src/
  components/   Nav, Modal, ProjectModal, CertModal, Pipeline, Loader, Cursor, primitives
  sections/     Hero, Pillars, About, Journey, Projects, Skills, Certificates, Impact, Contact
  visuals/      VisionField (canvas isometric scene), ProjectVisuals (per-project illustrations)
  data/         all content
  i18n/         language context, UI strings, glossary
  lib/          theme, overlay (modal + URL hash), date helpers
```

Motion respects `prefers-reduced-motion`; the hero animation also has a pause button.
