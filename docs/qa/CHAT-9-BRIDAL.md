# Chat 9 — dedicated Bridal Experience QA

## Scope
Replaced only the Bridal preview with a dedicated page, removed the unused preview entry. Retained existing homepage, About, Services, Portfolio, Contact preview and shared layout. Seven editorial sections, two new images, three existing bridal looks, four-stage journey, six FAQs and service/gallery/contact links. No runtime dependencies or backend added.

## Verified
- npm run lint, npm run typecheck, npm run build — passed; all six public routes statically generated.
- Production Chromium browser: tested widths 320, 390, 768, 1024 and 1440 CSS px; all five page images decoded, no horizontal page overflow, one H1, correct title and noindex, correct navigation state.
- All six FAQs expanded and collapsed using keyboard Enter/Space at all widths, first FAQ click and expanded-state checks.
- axe-core WCAG 2A/AA, WCAG 2.1 A/AA and best-practice rules: no detected violations across all five widths, both collapsed and first FAQ expanded. Not exhaustive accessibility certification.
- Verified journey jump link, all inquiry link destinations, actual contact navigation and browser Back, bridal services navigation and return, gallery navigation, six routes HTTP 200 with unique header/footer/H1, mobile navigation closes on selection. No JS page errors.
- Inspected full desktop and mobile screenshots.

## Limitations
Images are illustrative AI-generated demo assets, not actual client photographs. Real prices, availability, service packages, travel arrangements and booking delivery need business approval and future implementation. Current form is a demo and takes no payments. GitHub access returns 404, so commit remains local on dev. No merge or push to main performed. Automated browser QA was performed on Chromium, not all browser/device combinations.
