# Dev Setup — Landing

## Requisitos

- Node.js 20+
- pnpm 9+
- Docker (opcional, para Sonar y contenedores)
- GitHub CLI (opcional, para act)

## Instalar dependencias

```bash
corepack enable
pnpm install
```

> Nota: en este entorno `pnpm` no estaba disponible por defecto. Usa `corepack enable` o instala pnpm globalmente.

## Desarrollo local

```bash
pnpm dev
```

## Lint / Format / Test / Build

```bash
pnpm lint
pnpm format
pnpm test
pnpm build
```

## Husky + lint-staged

```bash
pnpm prepare
```

## CI local con act

1. Instalar act: https://github.com/nektos/act
2. Ejecutar el workflow:

```bash
act -W .github/workflows/ci.yml
```

## SonarQube local

```bash
docker compose -f docker-compose.sonar.yml up -d
```

Visita http://localhost:9000 y crea un token para ejecutar análisis.

```bash
pnpm sonar -- -Dsonar.login=TU_TOKEN
```

Si tienes problemas con el scanner local, instala el binario con:

```bash
pnpm add -D sonar-scanner
```

## Docker (build + run)

```bash
docker build -t landing .
docker run --rm -p 4321:4321 landing
```
