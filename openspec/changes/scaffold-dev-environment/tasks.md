# Tasks: Scaffold Dev Environment

## Phase 1: Foundation (Scaffold + Baseline Config)
- [x] 1.1 Create `package.json` with pnpm script contract (`dev/lint/format/test/test:ci/build/sonar/prepare`) and pin all dependency versions (no ranges).
- [x] 1.2 Generate and commit `pnpm-lock.yaml` using containerized `pnpm install --frozen-lockfile` workflow.
- [x] 1.3 Add `tsconfig.json`, `astro.config.mjs` (Vue integration, `output: static`, `site` + `base` for Pages), and scaffold `src/pages/index.astro` placeholder.
- [x] 1.4 Create `src/components/` directory and `src/placeholder.test.ts` (Vitest + @testing-library/vue minimal test).

## Phase 2: Tooling + Containerization
- [x] 2.1 Add `Dockerfile` (multi-stage `deps/build/prod`) with `ARG NODE_IMAGE=node:24-alpine@<digest>`; ensure stages use the ARG consistently.
- [x] 2.2 Create `docker-compose.dev.yml` (`web` service using `deps` stage, workspace volume mount, port 4321).
- [x] 2.3 Create optional `docker-compose.sonar.yml` for local SonarQube server.
- [x] 2.4 Create `eslint.config.cjs` (flat config: @eslint/js + typescript-eslint + eslint-plugin-vue + eslint-plugin-astro + prettier) and a legacy stub `.eslintrc.cjs` no-op.
- [x] 2.5 Add formatting and editor configs: `.prettierrc`, `.editorconfig`, `.lintstagedrc`.
- [x] 2.6 Add `vitest.config.ts` (jsdom env, coverage reporters `lcov` + `text`).
- [x] 2.7 Create `.husky/pre-commit` to run containerized `pnpm lint`, `pnpm format`, and `pnpm lint-staged` via `docker compose -f docker-compose.dev.yml run --rm web`.
- [x] 2.8 Add `sonar-project.properties` with source paths and coverage file path `coverage/lcov.info`.

## Phase 3: CI/CD + Docs Wiring
- [x] 3.1 Create `.github/workflows/ci.yml` using Node 24 + pnpm cache; run `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm test`, `pnpm build`, and optional `pnpm sonar` when secrets exist.
- [x] 3.2 Create `.github/workflows/cd-pages.yml` using `withastro/action@v6` and `actions/deploy-pages@v4`; ensure deploy on `master`.
- [x] 3.3 Author `README.dev-setup.md` documenting Docker-only workflow, script contract, `act -j ci` local CI, and optional Sonar usage.

## Phase 4: Verification (Spec Scenarios)
- [x] 4.1 Run `docker compose -f docker-compose.dev.yml run --rm web pnpm lint` and confirm zero ESLint errors (Spec: Lint passes).
- [x] 4.2 Run `docker compose -f docker-compose.dev.yml run --rm web pnpm test:ci` and verify `coverage/lcov.info` exists (Spec: Vitest + coverage).
- [x] 4.3 Run `docker compose -f docker-compose.dev.yml run --rm web pnpm build` and confirm `dist/` output (Spec: containerized build).
- [x] 4.4 Verify Node 24 pinning in `Dockerfile`, `docker-compose.dev.yml`, and `.github/workflows/ci.yml` (Spec: Node version consistency).
- [ ] 4.5 Run `act -j ci` (if available) to confirm local CI parity and update README notes if any deviations.