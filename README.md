# BA Ayuda · M6 Boss Final

Centro de ayuda para empleados con incidencias en tarjetas, huellas y terminales de acceso. Contiene seis guías de demostración por categoría, un buscador que tolera diferencias de tildes y mayúsculas, y artículos con instrucciones y guías relacionadas.

Proyecto académico con Next.js 16, App Router, React, TypeScript, Tailwind CSS, Zod y Vitest.

## Puesta en marcha

Probado con Node.js 24 y npm.

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Desde la portada, pulsa **Buscar una guía**, busca `registro biometrico` y abre el resultado. Puedes probar `fotocopiadora` para ver el estado sin coincidencias y visitar `/ayuda/guia-inexistente` para ver el 404.

## Arquitectura

| Archivo | Responsabilidad |
| --- | --- |
| `src/app/layout.tsx` | Layout raíz con cabecera, navegación y pie. |
| `src/app/ayuda/layout.tsx` | Layout anidado con ubicación y accesos por categoría. |
| `src/app/ayuda/(catalogo)/page.tsx` | Server Component del listado. El grupo `(catalogo)` conserva la URL `/ayuda` y acota la pantalla de carga. |
| `src/app/ayuda/[slug]/page.tsx` | Server Component que lee el parámetro de la URL, busca el artículo y usa `notFound()` si el catálogo se cargó pero el artículo no existe. |
| `src/lib/catalogo.ts` | Servicio del servidor que carga el catálogo, valida la respuesta con Zod y distingue el origen del error. |
| `src/app/api/buscar/route.ts` | Route Handler GET. Valida la consulta, reutiliza el catálogo y devuelve tarjetas en JSON. |
| `src/components/buscador.tsx` | Componente cliente con estado de entrada, envío y resultados. Consume el Route Handler mediante `fetch`. |
| `loading.tsx`, `error.tsx` y `not-found.tsx` en la sección | Comunican espera, fallo del catálogo y guía inexistente. `error.tsx` es cliente y usa `retry()` para volver a pedir los datos. |

El listado y el artículo acceden directamente al servicio de datos desde el servidor. El navegador usa la mini-API para las búsquedas. El JSON de búsqueda entrega solo lo necesario para las tarjetas. Los pasos de una guía se cargan al abrir su página.

### Fuente del catálogo

Por defecto, el servidor lee de forma asíncrona `src/data/articulos.json`. Esto permite usar la aplicación con los datos del repositorio desde el primer arranque.

Para activar la consulta HTTP, copia `.env.example` a `.env.local` y asigna `ARTICULOS_API_URL` a una URL de confianza que devuelva el mismo formato JSON. Reinicia Next.js. El listado y el detalle emplearán `fetch` del lado del servidor con un límite de espera de cinco segundos. Un fallo de la fuente HTTP se muestra como fallo de carga.

### Contrato del buscador

`GET /api/buscar?q=huella` recibe hasta 80 caracteres útiles para buscar en títulos, resúmenes y palabras clave. Para consultas de varias palabras tienen que aparecer todos los términos.

| Estado | Significado |
| --- | --- |
| 200 | Devuelve `{ resultados: [...] }`. Si ninguna guía coincide, `resultados` es un array vacío. |
| 400 | Falta una consulta válida. |
| 405 | Next.js rechaza métodos como POST. La búsqueda solo lee datos. |
| 500 | El catálogo local no pudo cargarse o validarse. |
| 502 | La fuente HTTP falló o devolvió un catálogo inválido. |

## Verificación

```sh
npm run lint
npm test
npm run build
```

- Vitest comprueba normalización, búsquedas con varias palabras, ausencia de coincidencias, validación de la consulta y el contrato HTTP del buscador. Son 13 casos, incluida una respuesta remota con slugs duplicados.
- Se arrancó el build en modo producción y se comprobó el HTML del listado y de una guía, el 404 de una guía inexistente y las respuestas del buscador.
- Una segunda instancia leyó el catálogo de un servidor HTTP local independiente. Se comprobó que la página y el buscador usaban los datos de ese origen y que, al simular una caída, la API devolvía 502. Una nueva consulta funcionó después de restaurar el origen.
- En navegador se verificó la navegación de la portada al catálogo, el envío con Enter, el aviso de búsqueda inválida, el estado vacío y la apertura del resultado. Se revisó el diseño en anchos de 360 y 1280 píxeles.

## Uso de IA

**Codex realizó gran parte del código** de esta misión, incluidas las páginas y estilos, la carga de datos, el Route Handler y las pruebas. El alumno aportó la temática y el logo en las prácticas anteriores, partió del esqueleto de Next.js y fijó el alcance de esta fase. En esta fase no se escribió funcionalidad a mano.

Extractos de instrucciones reales:

- «Este es dime de que trata y de que podriamos hacerlo para sacar una nota 90 o mas que sea facil de defender».
- «Para ir avanzando dejame hecho el m6 con todo lo que pide la practica los commits y todo».

La verificación de esta fase fue realizada por Codex mediante lint, pruebas, compilación y el recorrido descrito arriba. Durante la implementación, la primera versión del botón de error usaba `reset()`. Se revisó el comportamiento al tratarse de una consulta del servidor y una prueba de compilación también descartó `unstable_retry`, nombre que aparecía en una versión anterior de la documentación. La versión instalada expone `retry` en sus tipos, y esa opción vuelve a solicitar los datos. La revisión manual del alumno corresponde a su preparación posterior de la defensa.

## Autopsia

1. **Consultar el catálogo directamente desde las páginas del servidor.** Se descartó llamar a `/api/buscar` para obtener los artículos desde esas páginas. Compartir el servicio evita una petición interna y permite que el endpoint devuelva solo la información de búsqueda.
2. **Hacer la búsqueda al enviar el formulario.** Se descartó lanzar una petición por cada tecla. El envío explícito funciona con teclado y mantiene sencillo el manejo de peticiones. A cambio, el usuario debe confirmar su búsqueda.

## Referencias

- [Server y Client Components en Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components).
- [Carga de datos en Next.js](https://nextjs.org/docs/app/getting-started/fetching-data).
- [Route Handlers en Next.js](https://nextjs.org/docs/app/getting-started/route-handlers).

## Despliegue opcional

Para probar el bonus en Vercel, importa este repositorio como proyecto Next.js. Con el catálogo incluido funciona sin variables adicionales. Si configuras `ARTICULOS_API_URL`, usa una fuente HTTPS accesible desde Vercel.
