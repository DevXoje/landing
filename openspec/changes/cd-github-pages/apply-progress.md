# Apply Progress — GitHub Pages CD

## Implemented

- Added GitHub Actions workflow to build and deploy to GitHub Pages on push to `master`.
- Configured Astro base path for repo pages at `/DevXoje/`.
- Documented GitHub Pages deployment details in README.dev-setup.md.

## Notes

- Workflow uses pnpm + Node 24.x and deploys `dist/` via official Pages actions.
