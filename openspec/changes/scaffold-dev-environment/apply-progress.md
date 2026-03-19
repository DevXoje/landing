# Apply Progress — Scaffold Dev Environment

## Implemented

- Added Docker dev compose for containerized pnpm workflow.
- Updated Husky hooks to run containerized lint/format/lint-staged.
- Expanded README.dev-setup with container-first workflow, act/Sonar usage, and macOS volume tips.
- Ensured Sonar compose shares dev network.
- CI workflow includes optional Sonar step (requires secrets).

## Notes

- `pnpm install` may still need to run inside the dev container to regenerate pnpm-lock.yaml.
- Docker availability in this environment not yet confirmed.
