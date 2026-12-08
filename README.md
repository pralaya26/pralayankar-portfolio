# Pralayankar Swain — Portfolio Website

A React + TypeScript + Vite portfolio site using the Royal Midnight personal brand palette.

## Run locally

```bash
npm ci
npm run dev
```

## Validate and build

```bash
npm run typecheck
npm run lint
npm run build
```

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS and the existing shadcn/ui component base
- React Router
- Lucide icons (used selectively)

## Main site sections

Home, About, Skills, Experience, Projects, Achievements & Education, Interests, Contact and Footer.

Project collections are available at `/projects/<category-slug>`. The case-study layout preview is at `/case-study/identity-concept-preview`.

## Updating the portfolio content

### Project artwork

Project data is centralised in `src/data/portfolio.ts`.

1. Add approved artwork files to `public/assets/projects/`.
2. Add or update an `Artwork` entry under the matching `portfolioCategories` item.
3. Set the correct `title`, `subcategory`, `description`, and `image` path.
4. Set `placeholder: false` after replacing sample content with an approved real project.
5. Add a `caseStudySlug` only when a project needs a separate case-study page, and add its content to `caseStudies`.

The current gallery previews are temporary AI/vector samples and are visibly labelled as sample visuals. They should be replaced before the website is treated as a final public portfolio.

### Personal photos and resume

- Replace the `profileImage` URL in `HeroSection.tsx` and `AboutSection.tsx` with the final local profile image in `public/assets/profile/`.
- Add the final CV as `public/assets/resume/pralayankar-swain-cv.pdf`. The Hero's View Resume button checks for this file and opens it in a new tab once present; until then it shows a clear placeholder notice.

### Contact details

Update the constants and social profile links in `src/components/ContactSection.tsx` and `src/components/Footer.tsx`. Instagram is intentionally left unlinked until the correct profile URL is provided.

### Analytics

Copy `.env.example` to `.env` and add the real Google Analytics 4 measurement ID as `VITE_GA_MEASUREMENT_ID`. Analytics remains inactive until a valid ID is supplied.

### Contact form

The contact form uses FormSubmit's AJAX endpoint for `swainpralayankar@gmail.com`. FormSubmit may require a one-time inbox activation before email delivery begins. Test the first submission and complete that activation before launch.

## Deployment

- Netlify build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` contains the SPA fallback for React Router routes.
- The current production domain is `https://pralayankarswain.online/`.

## Before launch

- Replace all sample gallery artwork with approved original designs.
- Add the final profile photos and CV PDF.
- Confirm education and experience dates, role descriptions, awards and any statistics.
- Add the Instagram URL and verify all contact/social links.
- Add the GA4 ID and Search Console verification token.
- Test the FormSubmit activation and delivery.
- Run responsive, accessibility, SEO and performance checks on the production build.
