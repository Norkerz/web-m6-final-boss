import type { Articulo, VistaArticulo } from "./articulos";

export const MAXIMO_CONSULTA = 80;

export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function buscarArticulos(articulos: Articulo[], consulta: string): VistaArticulo[] {
  const normalizada = normalizar(consulta);
  if (!normalizada) return [];

  const terminos = normalizada.split(" ");

  return articulos
    .filter((articulo) => {
      const texto = normalizar([
        articulo.titulo,
        articulo.resumen,
        ...articulo.palabrasClave,
      ].join(" "));
      return terminos.every((termino) => texto.includes(termino));
    })
    .map(({ slug, categoria, titulo, resumen, minutos }) => ({
      slug, categoria, titulo, resumen, minutos,
    }));
}

export type RespuestaBusqueda = { resultados: VistaArticulo[] };
