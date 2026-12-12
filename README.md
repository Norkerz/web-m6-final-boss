# M6 · Boss Final · BA Ayuda

Esqueleto inicial de Next.js 16, React, TypeScript, Tailwind CSS y ESLint.
Solo contiene la plantilla vacía del generador oficial; las funcionalidades todavía no están implementadas.

## Retomar otro día

Abre una terminal en esta carpeta y ejecuta:

```sh
npm run dev
```

Abre la dirección que indique la terminal, normalmente http://localhost:3000.
Para detener el servidor, pulsa Ctrl+C.

## Carpetas preparadas

- src/app: páginas y layouts de Next.js. page.tsx y layout.tsx son la plantilla mínima.
- src/app/ayuda: futura sección de ayuda.
- src/app/ayuda/[slug]: futura página dinámica de cada artículo.
- src/app/api/buscar: futuro Route Handler de búsqueda.
- src/components: futuros componentes visuales.
- src/lib: futuras funciones para consultar y preparar datos.
- src/types: futuros tipos compartidos, si hacen falta.
- public: imágenes y otros archivos estáticos.

Las carpetas reservadas están vacías a propósito. Todavía no hay API, artículos ni buscador.

## Archivos básicos

- package.json: dependencias y comandos.
- package-lock.json: versiones resueltas de las dependencias.
- tsconfig.json: configuración de TypeScript.
- next.config.ts: configuración de Next.js.
- next-env.d.ts: tipos generados por Next.js; no editar a mano.
- eslint.config.mjs: comprobaciones de código.
- src/app/globals.css: importación de Tailwind.
- .gitignore: excluye dependencias, compilaciones y archivos de entorno.

## Comprobaciones disponibles

```sh
npm run lint
npm run build
```

No se ha creado un repositorio Git ni se han realizado commits.
