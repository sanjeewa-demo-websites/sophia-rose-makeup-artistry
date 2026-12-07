# Sophia Rose Makeup Artistry

Luxury editorial makeup artist portfolio. All four homepage frontend phases are complete locally: navigation, hero, introduction, services, interactive portfolio, experience, example testimonial, demo inquiry, footer and final polish. See `docs/qa/FINAL-HOMEPAGE-REVIEW.md` for testing and limitations.

## Run locally

Requirements: Node.js 20.9+ (use a maintained LTS release), npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The initial route shows the complete frontend homepage. Booking inquiries are demonstration-only: the form does not send or store information.

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
```

## Structure

- `src/app`: App Router, metadata, global design tokens, favicon.
- `src/components/brand`: reusable brand components.
- `src/components/ui`: shared layout primitives.
- `src/components/home`: planned homepage sections.
- `src/content`: typed, replaceable frontend content and image roles.
- `public/brand`: SVG brand assets.
- `public/images/home`: approved photography location.
- `docs/ai`: phase status and handoff.

Fonts are bundled locally, so no live Google Fonts request is needed.
No backend, database, booking submission, production deployment, or Payload integration is included yet.
The preview is marked noindex until production approval. Do not add private credentials to Git.

## Git workflow

Develop on `dev`; never merge into `main` without approval.
This checkpoint is local because the target GitHub repository was not accessible during phase 1. It must be reconciled with the actual remote contents before pushing.

## Deployment readiness

This is a demo frontend, not a live booking website. Noindex stays enabled. Optionally set `SITE_URL` to the verified deployment URL to populate canonical and social image metadata. CMS, booking backend, production deployment and replacing illustrative content are future scope.
