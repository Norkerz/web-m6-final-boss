import { buscarArticulos, MAXIMO_CONSULTA, normalizar, type RespuestaBusqueda } from "@/lib/busqueda";
import { ErrorCatalogo, obtenerArticulos } from "@/lib/catalogo";

export async function GET(peticion: Request) {
  const consulta = new URL(peticion.url).searchParams.get("q")?.trim() ?? "";

  if (consulta.length > MAXIMO_CONSULTA || !normalizar(consulta)) {
    return Response.json({ error: "Escribe entre 1 y 80 caracteres con letras o números." }, { status: 400 });
  }

  try {
    const articulos = await obtenerArticulos();
    const cuerpo: RespuestaBusqueda = { resultados: buscarArticulos(articulos, consulta) };
    return Response.json(cuerpo, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = error instanceof ErrorCatalogo && error.origen === "remoto" ? 502 : 500;
    return Response.json({ error: "No pudimos consultar el catálogo. Vuelve a intentarlo." }, { status });
  }
}
