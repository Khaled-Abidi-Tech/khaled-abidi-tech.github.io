# Khaled Abidi Portfolio

A bilingual, responsive developer portfolio for Khaled Abidi built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide.

## Features

- French and English content
- Dark and light themes
- Eight completed project case studies, with three featured projects (.NET, Android and web), filters, and a separate interactive JobTrack prototype
- Three bilingual technical articles on Android WebView, C# object-oriented design and SQL reporting, with illustrative code examples
- Authentic project screenshots, a source-derived simplified CitéHub class diagram and a relational SQL schema, and a professional profile portrait
- Live demos of BRÉVANO and the CV Generator; direct language-matched ATS PDF download
- Live public GitHub profile data
- Interactive terminal and privacy-first contact form
- Responsive CV page with English and French one-page PDFs, plus single-column ATS-friendly versions; language selection persists between the portfolio and CV
- Page-specific canonical URLs, a social-sharing preview, sitemap, robots rules, and custom icon
- Keyboard-accessible dialogs, skip navigation, and reduced-motion support
- Static export deployed automatically to GitHub Pages

## Featured project

**Khaled Abidi — CV Generator / Générateur de CV** is a responsive static HTML, CSS, and JavaScript application for building a CV with a live preview, dynamic experience and education rows, competencies, three themes, a 390px mobile layout, and print/save-as-PDF support.

- [Live project](https://khaled-abidi-tech.github.io/khaled-cv-generator/)
- [Source repository](https://github.com/Khaled-Abidi-Tech/khaled-cv-generator)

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

`https://khaled-abidi-tech.github.io`

## Optional contact configuration

The supplied public LinkedIn profile is enabled by default: [Khaled Abidi](https://www.linkedin.com/in/khaled-abidi). The email address remains optional. To configure or override public contact values locally, use `.env.local`:

```dotenv
NEXT_PUBLIC_CONTACT_EMAIL=your-public-email@example.com
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/khaled-abidi
```

For GitHub Pages, add the same `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_LINKEDIN_URL` names as repository Actions variables. The deployment workflow reads these public values; a missing or blank LinkedIn variable uses the default profile, and a missing email hides the email link.

For direct message submission without displaying the recipient's email address, create a form in [Formspree](https://formspree.io/), verify the recipient address, and copy the form endpoint from its Integration tab.

The portfolio now uses its supplied Formspree form endpoint by default. To change it, set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` for local development and as a GitHub Actions repository variable for GitHub Pages. Its value must be the form-specific URL provided by Formspree (not an email address). Run the deployment workflow again after changing the variable.

When configured, the form submits to Formspree and shows a confirmation only after a successful HTTP response. With no Formspree endpoint, it opens an email draft if a public email is configured, or copies the message and links directly to LinkedIn. It never claims that a copied message was sent.

## Main files

- `src/data/portfolio.ts` - bilingual profile and project content
- `src/components/Portfolio.tsx` - main portfolio and interactions
- `src/components/CvPage.tsx` - bilingual CV page
- `src/app/globals.css` - responsive, dark/light, and print styles
- `public/Khaled-Abidi-CV.pdf` - English CV
- `public/Khaled-Abidi-CV-FR.pdf` - French CV
- `public/Khaled-Abidi-CV-ATS.pdf` - English single-column ATS-friendly CV
- `public/Khaled-Abidi-CV-ATS-FR.pdf` - French single-column ATS-friendly CV
- `public/social-preview.jpg` - 1200 × 630 portrait-based social preview
- `public/project-previews/citehub-uml.png` - simplified class diagram based on CitéHub’s private academic UML; no personal data or private source included
- `src/data/cv.ts` - bilingual CV content and approved public CV contact


## JobTrack prototype / Prototype JobTrack

[Interactive demo](https://khaled-abidi-tech.github.io/jobtrack/) · [Local backend setup](projects/jobtrack/README.md). AI-assisted prototype; the public demo stores data in the browser. The ASP.NET Core/PostgreSQL CRUD API runs locally only. An optional public read-only sample API can be deployed separately; it accepts no personal applications and stores nothing.

## Automated quality checks

See [the Quality workflow](https://github.com/Khaled-Abidi-Tech/khaled-abidi-tech.github.io/actions/workflows/quality.yml) for browser, accessibility, Lighthouse and local API smoke tests. Results are measured by CI, not guaranteed in advance. Browser checks cover both languages, all project dialogs, the light and dark themes, ATS downloads, contact submission and error handling, and JobTrack. The form success message confirms service acceptance, not inbox delivery; LinkedIn remains a direct alternative.
