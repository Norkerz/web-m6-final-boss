import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { catalogoSchema, type Articulo } from "./articulos";

export class ErrorCatalogo extends Error {
  constructor(readonly origen: "local" | "remoto", causa: unknown) {
    super("No se pudo cargar el catálogo de guías.", { cause: causa });
    this.name = "ErrorCatalogo";
  }
}

export async function obtenerArticulos(): Promise<Articulo[]> {
  const url = process.env.ARTICULOS_API_URL?.trim();

  try {
    let datos: unknown;
    if (url) {
      const respuesta = await fetch(url, {
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5_000),
      });

      if (!respuesta.ok) throw new Error(`Respuesta HTTP ${respuesta.status}`);
      datos = await respuesta.json();
    } else {
      const ruta = join(process.cwd(), "src", "data", "articulos.json");
      datos = JSON.parse(await readFile(ruta, "utf8"));
    }

    return catalogoSchema.parse(datos);
  } catch (causa) {
    throw new ErrorCatalogo(url ? "remoto" : "local", causa);
  }
}
