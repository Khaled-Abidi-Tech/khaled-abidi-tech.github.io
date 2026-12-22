# Khaled Abidi Portfolio

A bilingual, responsive developer portfolio for Khaled Abidi built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide.

## Features

- French and English content
- Dark and light themes
- Filterable academic project case studies
- Live public GitHub profile data
- Interactive terminal and privacy-first contact form
- Responsive CV page with English and French one-page PDFs
- Metadata, sitemap, robots rules, and custom icon
- Static export deployed automatically to GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validate and build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

The production build is generated in `out`; `npm start` serves that static version locally.

## Public deployment

Pushes to `main` run `.github/workflows/deploy.yml` and publish the portfolio to:

`https://khaledabidi42-lgtm.github.io`

## Optional contact configuration

The portfolio intentionally does not invent a private email address or LinkedIn profile. To enable direct contact links, provide your own public values in `.env.local`:

```dotenv
NEXT_PUBLIC_CONTACT_EMAIL=your-public-email@example.com
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
```

For GitHub Pages, add the same `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_LINKEDIN_URL` names as repository Actions variables. The deployment workflow reads these public values and hides each contact link until its real value is available.

Without an email, the contact form prepares and copies the message for the visitor while linking to GitHub.

## Main files

- `src/data/portfolio.ts` - bilingual profile and project content
- `src/components/Portfolio.tsx` - main portfolio and interactions
- `src/components/CvPage.tsx` - bilingual CV page
- `src/app/globals.css` - responsive, dark/light, and print styles
- `public/Khaled-Abidi-CV.pdf` - English CV
- `public/Khaled-Abidi-CV-FR.pdf` - French CV
