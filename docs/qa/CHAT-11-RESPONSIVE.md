# Responsive refinement and preview

Preserved all six Next.js routes and the established editorial design. Increased mobile body and caption text, tablet form-control and label sizes, improved CTA wrapping, small-phone heading sizing, tablet home/service grids, narrow portfolio filters, and short landscape photo-viewer layout. Normalized the active navigation path for trailing slashes.

Checks: ESLint, TypeScript and production build passed. Static export in a separate preview checkout also built successfully (original Next.js config remains unchanged). The first browser audit began checking 20 widths across all six routes, with no reported issue in its first 22 measurements; the browser blocked a final expanded test page, so exhaustive post-change browser coverage is not claimed. Previous per-page QA remains recorded. Owner-only static preview is for design review, not a public booking website.

The GitHub connector returned 404 and direct remote access had no available authentication. Preserve local dev history and reconcile the remote repository before pushing. The preview is a separate copy, not the target GitHub repository. No changes to main.
