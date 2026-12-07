# Chat 10 — Contact & Booking QA

## Scope
Replaced the final remaining editorial preview with a dedicated Contact & Booking page; removed unused generic preview content/component. All five earlier pages and shared layout retained. New studio still life, service choices, inquiry guidance, accessible two-fieldset form, review/edit/reset, three future inquiry stages and three FAQs. No new runtime dependencies or backend.

## Verified
- npm run lint, npm run typecheck, npm run build — passed; six public routes statically generated.
- Production Chromium: tested 320, 390, 768, 1024 and 1440 CSS px; one H1, route-specific title, noindex, image decoded, no horizontal overflow.
- All five sizes: required name/email/service, whitespace-only name, invalid email, past date, non-integer party size, optional blanks, seven-field preview, editing with preserved values, service changes, and resetting all fields.
- Error summary focus, error links, associated inline errors, focus on review and return to form; all three FAQs keyboard-opened/closed.
- axe-core WCAG 2A/AA, WCAG 2.1 A/AA and best-practice rule sets: no detected violations in blank, invalid and review states at all five widths. Not an exhaustive accessibility certification.
- All six routes returned HTTP 200 with unique H1/header/footer. Verified inquiry jump, service/bridal/portfolio links, mobile menu and browser Back. No JS errors or detected inquiry submission requests or local/session storage writes in the tested flow.
- JavaScript-disabled form remains disabled with a visible fallback notice. No name attributes or transport; the draft stays in React state only.
- Inspected full desktop/mobile and review screenshots using sample values.

## Limitations
Not a live booking system. No form delivery, persistence, real availability, payments, prices or real business contact details. Client-side validation must be supplemented by server validation in Chat 14. Imagery is AI-generated and illustrative. GitHub repository still returns 404; checkpoint remains local on dev, main untouched. Automated browser testing used Chromium, not all browsers/devices. Full site frontend audit follows in Chat 11.
