# Dev Setup — Landing

## Requisitos

- Docker Desktop (recomendado: toda la toolchain corre en contenedor)
- GitHub CLI (opcional, para act)
- Node.js 20+ y pnpm 9+ (solo si quieres correr sin Docker)

## Desarrollo con Docker (recomendado)

### Construir y levantar el contenedor

```bash
docker compose -f docker-compose.dev.yml up --build
```

### Instalar dependencias dentro del contenedor

```bash
docker compose -f docker-compose.dev.yml run --rm web pnpm install
```

### Abrir un shell dentro del contenedor

```bash
docker compose -f docker-compose.dev.yml run --rm web sh
```

### Comandos de calidad desde el contenedor

```bash
docker compose -f docker-compose.dev.yml run --rm web pnpm lint
docker compose -f docker-compose.dev.yml run --rm web pnpm format
docker compose -f docker-compose.dev.yml run --rm web pnpm test
```

> macOS: si notas lentitud con los volúmenes, prueba habilitar "Use gRPC FUSE" en Docker Desktop o cambia el volumen a `:cached`/`:delegated` en `docker-compose.dev.yml`.

## Desarrollo local (sin Docker)

```bash
corepack enable
pnpm install
pnpm dev
```

## Lint / Format / Test / Build

```bash
pnpm lint
pnpm format
pnpm test
pnpm build
```

## Publicación en GitHub Pages (CD)

El deployment se ejecuta automáticamente al hacer push a `master`.

- Workflow: `.github/workflows/cd-pages.yml`
- URL publicada: https://<user>.github.io/DevXoje

Notas:

- El sitio usa `base: "/DevXoje/"` en `astro.config.mjs` para que los assets resuelvan en GitHub Pages.
- No se requiere CNAME (repo pages).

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

> Tip: si el workflow requiere secretos (Sonar), pásalos con `-s` (ver sección Sonar).

## SonarQube local

```bash
docker compose -f docker-compose.sonar.yml up -d
```

Visita http://localhost:9000 y crea un token para ejecutar análisis.

```bash
docker compose -f docker-compose.dev.yml run --rm web pnpm sonar -- -Dsonar.login=TU_TOKEN
```

### Sonar en CI (act)

```bash
act -W .github/workflows/ci.yml -s SONAR_TOKEN=TU_TOKEN -s SONAR_HOST_URL=http://host.docker.internal:9000
```

### Secretos requeridos (GitHub Actions)

- `SONAR_TOKEN`: token de SonarQube
- `SONAR_HOST_URL`: URL del servidor Sonar (ej. http://host.docker.internal:9000)

Si tienes problemas con el scanner local, instala el binario con:

```bash
pnpm add -D sonar-scanner
```

## Docker (build + run prod)

```bash
docker build -t landing .
docker run --rm -p 4321:4321 landing
```
