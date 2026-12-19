# Apply Progress: Scaffold Dev Environment

**What**: Set up a fully containerized development environment for an Astro+Vue project with strict quality gates, CI/CD, and GitHub Pages deployment.

**Why**: To provide a reproducible, consistent setup for contributors and ensure quality via automated gates.

**Where**: 
- `package.json`, `pnpm-lock.yaml`
- `Dockerfile`, `docker-compose.dev.yml`, `docker-compose.sonar.yml`
- `eslint.config.cjs`, `.prettierrc`, `.lintstagedrc`, `.husky/pre-commit`
- `.github/workflows/ci.yml`, `.github/workflows/cd-pages.yml`
- `astro.config.mjs`, `vitest.config.ts`, `tsconfig.json`
- `README.dev-setup.md`
- `src/pages/index.astro`, `src/components/`, `src/placeholder.test.ts`

**Learned**: 
- Containerizing the dev tooling ensures parity across machines and CI.
- Pinning Node version and dependencies avoids drift.
- Using the official `withastro/action` simplifies GitHub Pages deployment.
- ESLint v10 flat config requires `eslint.config.cjs`; the legacy `.eslintrc.cjs` is kept as a no-op to avoid editor warnings.
- Husky hooks must call containerized commands to maintain consistency.
- The `base` and `site` in `astro.config.mjs` are required for correct asset paths on GitHub Pages.
- All dependencies are pinned to exact versions; pnpm-lock.yaml is generated inside the container.
- The workflow successfully builds, lints, tests, and deploys to GitHub Pages.

**Next Steps**: 
- Archive this change (`sdd-archive`) to move delta specs to main specs.
- Proceed with implementing the first feature (e.g., timeline-segment-behavior) under a new SDD change.