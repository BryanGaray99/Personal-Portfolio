# Bryan Garay Portfolio (Vite + React)

Portafolio personal construido con **Vite**, **React** y **TypeScript**.

## Requisitos

- Node.js (recomendado: **>= 18**)
- pnpm (si no lo tienes instalado globalmente, puedes usar `npx`)

## Instalación

Desde la raíz del repo:

```bash
cd bryan-garay-portfolio
npx --yes pnpm@9 install
```

## Desarrollo

```bash
cd bryan-garay-portfolio
npx --yes pnpm@9 run dev
```

Luego abre la URL que imprime Vite (por defecto `http://127.0.0.1:5173/`).

## Build (producción)

```bash
cd bryan-garay-portfolio
npx --yes pnpm@9 run build
```

El output queda en `bryan-garay-portfolio/dist/public/`.

## Vista previa del build

```bash
cd bryan-garay-portfolio
npx --yes pnpm@9 run serve
```

## Typecheck

```bash
cd bryan-garay-portfolio
npx --yes pnpm@9 run typecheck
```

## Estructura

- `bryan-garay-portfolio/`: app (Vite + React)
  - `src/`: código fuente
  - `src/assets/`: imágenes usadas por el portafolio (importadas desde React)
  - `public/`: assets estáticos (favicon, opengraph, etc.)
  - `dist/public/`: salida del build

## Variables de entorno (opcional)

El proyecto funciona sin configuración extra. Si quieres, puedes definir:

- `PORT`: puerto para `dev` / `preview` (por defecto 5173)
- `BASE_PATH`: base path para el build (por defecto `/`)

