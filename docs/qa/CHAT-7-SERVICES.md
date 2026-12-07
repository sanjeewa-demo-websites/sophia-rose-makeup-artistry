# Chat 7 — Dedicated Services page

- Replaced the /services preview with five sections: cinematic hero, three signature services, three-step inquiry journey, expandable FAQ, and CTA.
- Typed service feature content and CSS module, with reusable image/link primitives and native details/summary FAQ controls. Stable category anchors use Next Link to preserve browser history.
- Generated and optimized a new landscape editorial hero (1536 × 1024 WebP, 76.4 KB); the three signature portraits reuse approved illustrative homepage imagery. Prompt direction recorded in public/images/services/README.md.
- No fabricated exact prices, availability, credentials, or policy commitments. Scope and rates must be confirmed before commercial launch. The inquiry links lead to the Contact preview; real inquiry handling and service-prefill are future work.
- Home, About, and remaining routes preserved. The image slot type now permits 3:2 aspect ratio; no homepage visual/content edits. No additional runtime dependencies. Noindex remains on.

## Verification
- ESLint, TypeScript and production build passed.
- Tested 320, 390, 768, 1024 and 1440 CSS pixels: all service sections, four images, metadata, noindex and no horizontal overflow.
- Automated axe WCAG 2/2.1 A/AA and best-practice checks passed at all five widths; not accessibility certification.
- FAQ keyboard Enter/Space expand/collapse, category links, browser Back, Bridal/Contact/Portfolio destinations, all six routes and mobile navigation passed.
- No browser JavaScript page errors observed. Desktop and mobile screenshots inspected.
- GitHub repository API returns 404; changes committed locally to dev, main untouched.
