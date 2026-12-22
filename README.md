# Khaled Abidi Portfolio

A bilingual, responsive developer portfolio for Khaled Abidi built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide.

## Features

- French and English content
- Dark and light themes
- Four recruiter-priority project previews backed by live demos or architecture visuals
- Eight filterable project case studies across .NET, Android, SQL, and web
- Architecture, validation, and honest limitations in each case study
- Evidence-backed skill groups and expandable technical notes
- Five future concepts separated from completed work in a clear roadmap
- Skill levels and Canadian-market learning priorities backed by project evidence
- Live public GitHub profile data
- Interactive terminal and privacy-first contact form
- Responsive CV page with English and French one-page PDFs
- ATS-friendly English and French one-column PDF variants
- Metadata, sitemap, robots rules, and custom icon
- Static export deployed automatically to GitHub Pages

## Featured project

**Khaled Abidi — CV Generator / Générateur de CV** is a responsive static HTML, CSS, and JavaScript application for building a CV with a live preview, dynamic experience and education rows, competencies, three themes, a 390px mobile layout, and print/save-as-PDF support.

- [Live project](https://khaledabidi42-lgtm.github.io/khaled-cv-generator/)
- [Source repository](https://github.com/khaledabidi42-lgtm/khaled-cv-generator)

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

- `src/data/portfolio.ts` - bilingual profile, project evidence, skills, and roadmap content
- `src/components/Portfolio.tsx` - main portfolio and interactions
- `src/components/CvPage.tsx` - bilingual CV page
- `src/app/globals.css` - responsive, dark/light, and print styles
- `public/Khaled-Abidi-CV.pdf` - English CV
- `public/Khaled-Abidi-CV-FR.pdf` - French CV
- `public/Khaled-Abidi-CV-ATS.pdf` - English ATS CV
- `public/Khaled-Abidi-CV-ATS-FR.pdf` - French ATS CV
