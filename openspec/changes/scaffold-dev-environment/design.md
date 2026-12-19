# Design: Scaffold Dev Environment

## Technical Approach

Container-first scaffolding: all quality gates run inside Docker so the host only needs Docker (not Node/pnpm). A single `deps` stage in the Dockerfile installs dependencies; `docker-compose.dev.yml` mounts the workspace as a volume so edits are reflected without rebuilding. CI mirrors the same pnpm script contract; CD uses the official Astro GitHub Action for Pages.

## Architecture Decisions

| Decision | Choice | Alternatives | Rationale |
|----------|--------|--------------|-----------|
| Package manager | pnpm | npm, yarn, bun | Strict hoisting control; lockfile is deterministic; corepack managed inside container |
| Node version pin | `node:24-alpine` + digest `sha256:7fddd9...` as `ARG NODE_IMAGE` | floating tag, LTS | Digest prevents silent image drift; ARG allows override without editing multiple files |
| ESLint config format | Flat config (`eslint.config.cjs`, CJS module) | Legacy `.eslintrc.cjs` | ESLint v10 removed legacy config support; CJS chosen because `package.json` is `"type":"module"` and `.cjs` extension keeps ESM/CJS boundary explicit |
| ESLint rule base | `@eslint/js` + `typescript-eslint` + `eslint-plugin-vue` + `eslint-plugin-astro` | airbnb-base (dropped) | airbnb-base doesn't publish flat config; plugin stack covers all file types present (`.ts`, `.vue`, `.astro`) |
| Test runner | Vitest + jsdom + `@testing-library/vue` | Jest, Playwright | Vitest shares Vite config; no extra transpilation; jsdom sufficient for unit/component tests |
| Coverage format | lcov + text reporters | Istanbul HTML, c8 | `lcov.info` feeds optional SonarQube; text for CI readability |
| CD target | GitHub Pages via `withastro/action@v6` + `actions/deploy-pages@v4` | Netlify, Vercel, manual rsync | Zero-config Astro Pages action; matches free-tier repo pages; `base: /DevXoje/` set in `astro.config.mjs` |
| Pre-commit hooks | Husky + lint-staged; hooks invoke `docker compose run --rm web` | Direct host pnpm | Guarantees hooks run in same container environment; prevents "works on my machine" |
| Sonar integration | Optional `pnpm sonar` step, skipped if secrets absent | Always-on, third-party SaaS | Keeps CI green without mandatory server; local `docker-compose.sonar.yml` available |

## Data Flow

```
Developer edits file
        │
        ▼
git commit triggered
        │
  .husky/pre-commit
        │
  docker compose run --rm web
        ├── pnpm lint     (eslint.config.cjs)
        ├── pnpm format   (prettier)
        └── pnpm lint-staged (.lintstagedrc)
                │
        commit accepted/rejected
                │
        push to branch
                │
  GitHub Actions: ci.yml
        ├── pnpm install (frozen)
        ├── pnpm lint
        ├── pnpm test
        ├── pnpm build  →  dist/
        └── pnpm sonar (optional)
                │
  push to master
                │
  GitHub Actions: cd-pages.yml
        ├── withastro/action@v6  →  dist/
        └── actions/deploy-pages@v4  →  github-pages env
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `package.json` | Create | Scripts contract (`dev/lint/format/test/test:ci/build/sonar/prepare`); pinned deps |
| `pnpm-lock.yaml` | Create | Committed lockfile for `--frozen-lockfile` installs |
| `Dockerfile` | Create | Multi-stage: `deps`, `build`, `prod`; `ARG NODE_IMAGE` with digest |
| `docker-compose.dev.yml` | Create | `deps` target; workspace volume mount; port 4321 |
| `docker-compose.sonar.yml` | Create | Optional SonarQube local server |
| `eslint.config.cjs` | Create | Flat config: js + astro + vue + ts-eslint + prettier + import |
| `.eslintrc.cjs` | Create (legacy stub) | Legacy file kept as no-op to avoid stray editor warnings |
| `.prettierrc` | Create | Shared formatting baseline |
| `.editorconfig` | Create | Editor-level consistency |
| `vitest.config.ts` | Create | jsdom env; lcov+text coverage reporters |
| `astro.config.mjs` | Create | Vue integration; `output: static`; `site`/`base` for Pages |
| `tsconfig.json` | Create | TypeScript config for Astro+Vue |
| `.husky/pre-commit` | Create | Docker-wrapped lint + format + lint-staged |
| `.lintstagedrc` | Create | Per-file-type prettier+eslint on staged files |
| `.github/workflows/ci.yml` | Create | lint → test → build; Node 24; pnpm cache; optional Sonar |
| `.github/workflows/cd-pages.yml` | Create | Build via withastro/action; deploy via deploy-pages |
| `sonar-project.properties` | Create | SonarQube project key, source, and coverage paths |
| `README.dev-setup.md` | Create | Setup guide: Docker, scripts, act, Sonar |
| `src/placeholder.test.ts` | Create | Minimal test to keep coverage pipeline non-empty |
| `src/pages/index.astro` | Create | Scaffold placeholder page |
| `src/components/` | Create | Placeholder component directory |

## Interfaces / Contracts

```bash
# Required script contract (AGENTS.md)
pnpm dev          # Astro dev server on :4321
pnpm lint         # ESLint --fix
pnpm format       # Prettier --check
pnpm test         # vitest run
pnpm test:ci      # vitest run --coverage  →  coverage/lcov.info
pnpm build        # astro build  →  dist/
pnpm sonar        # sonar-scanner (optional, needs env vars)
```

```yaml
# Container invocation contract
docker compose -f docker-compose.dev.yml run --rm web pnpm <script>
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | Placeholder component renders | Vitest + jsdom + @testing-library/vue |
| Lint gate | ESLint passes on all source | `pnpm lint` in CI |
| Build gate | `dist/` produced without errors | `pnpm build` in CI |
| CD smoke | Pages URL resolves after deploy | Manual browser check post-deploy |

## Migration / Rollout

No migration required — this change bootstraps a previously empty repository. All files are new. Rollback: delete added files and revert to empty-repo state.

## Open Questions

- [ ] `.eslintrc.cjs` (legacy stub) can be deleted once editors confirm flat config discovery works — no code dependency on it
- [ ] `@astrojs/node` in `dependencies` is unused for static output (`output: static`); can be removed in a follow-up cleanup
- [ ] Husky hooks invoke `docker compose run --rm web` which rebuilds the image on first run — may add latency; consider pre-building image in contributor docs