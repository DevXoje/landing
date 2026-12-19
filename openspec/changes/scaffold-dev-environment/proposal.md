# Proposal: Scaffold Dev Environment

## Intent
Establish a reproducible, containerized development environment for the Astro+Vue portfolio with strict quality gates, local CI parity, and deploy-ready defaults so contributors can build, test, and deploy consistently.

## Scope
### In Scope
- Astro+Vue scaffold with pnpm scripts (dev/lint/test/build) and pinned dependencies.
- Containerized workflow (Dockerfile + docker-compose.dev.yml) for install, lint, test, build, and hooks.
- Quality tooling: ESLint v10 flat config, Prettier, Vitest + coverage, Sonar optional.
- CI workflow (GitHub Actions) aligned with containerized commands and local CI via nektos/act.
- CD baseline to GitHub Pages (Astro base path), documented in README.dev-setup.md.

### Out of Scope
- Production content, timeline features, avatar logic, or GSAP animations.
- UI/UX polish beyond scaffold placeholders.
- SonarQube server provisioning in CI (kept optional/local).

## Approach
Use container-first scaffolding: generate Astro+Vue structure, pin Node 24 across Docker/CI, run pnpm in containers, enforce lint/test gates with Husky + lint-staged, and provide CI/CD workflows that mirror local commands.

## Affected Areas
| Area | Impact | Description |
|------|--------|-------------|
| package.json, pnpm-lock.yaml | New/Modified | Scripts, pinned deps, Vitest/ESLint tooling |
| Dockerfile, docker-compose.dev.yml | New/Modified | Containerized dev and build |
| eslint.config.cjs | New | ESLint v10 flat config |
| .github/workflows/ci.yml | New/Modified | CI with Node 24 and pnpm |
| .github/workflows/cd-pages.yml | New | GitHub Pages deploy |
| README.dev-setup.md | New/Modified | Local setup, act, Sonar instructions |

## Risks
| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Docker dependency adds friction | Med | Document host requirements + alternatives |
| Node version mismatch | Low | Pin Node 24 in Docker + CI |
| Hooks slow dev flow | Low | Keep hooks minimal and containerized |

## Rollback Plan
Revert scaffold commits and remove container/CI/CD files; restore previous workflow or keep repo empty scaffold. Remove Husky hooks and workflow YAMLs to return to no-gate state.

## Dependencies
- Docker Desktop (or compatible engine)
- pnpm (inside container), Node 24 in CI
- GitHub Actions + optional nektos/act

## Success Criteria
- [ ] `docker compose -f docker-compose.dev.yml run --rm web pnpm lint/test/build` pass
- [ ] CI workflow succeeds on push
- [ ] CD workflow deploys Astro build to GitHub Pages
- [ ] README.dev-setup.md documents reproducible local setup