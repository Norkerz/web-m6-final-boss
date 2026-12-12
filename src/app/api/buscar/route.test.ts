import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import datos from "@/data/articulos.json";
import { GET } from "./route";

vi.mock("server-only", () => ({}));

function peticion(consulta?: string): Request {
  const url = new URL("http://localhost/api/buscar");
  if (consulta !== undefined) url.searchParams.set("q", consulta);
  return new Request(url);
}

beforeEach(() => vi.stubEnv("ARTICULOS_API_URL", ""));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("GET /api/buscar", () => {
  it("devuelve 200 y tarjetas encontradas desde el catálogo local", async () => {
    const respuesta = await GET(peticion("lector sin conexión"));
    expect(respuesta.status).toBe(200);
    await expect(respuesta.json()).resolves.toMatchObject({
      resultados: [{ slug: "terminal-sin-conexion" }],
    });
  });

  it("distingue la ausencia de coincidencias de un error", async () => {
    const respuesta = await GET(peticion("fotocopiadora"));
    expect(respuesta.status).toBe(200);
    await expect(respuesta.json()).resolves.toEqual({ resultados: [] });
  });

  it.each([undefined, "  ", "!!!", "a".repeat(81)])("rechaza la consulta inválida %s antes de cargar datos", async (consulta) => {
    const fetchCatalogo = vi.fn();
    vi.stubEnv("ARTICULOS_API_URL", "https://example.test/catalogo.json");
    vi.stubGlobal("fetch", fetchCatalogo);

    expect((await GET(peticion(consulta))).status).toBe(400);
    expect(fetchCatalogo).not.toHaveBeenCalled();
  });

  it("usa el catálogo remoto cuando hay una fuente configurada", async () => {
    vi.stubEnv("ARTICULOS_API_URL", "https://example.test/catalogo.json");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([datos[5]])));

    const respuesta = await GET(peticion("fichaje"));
    expect(respuesta.status).toBe(200);
    await expect(respuesta.json()).resolves.toMatchObject({
      resultados: [{ slug: "registro-asistencia-no-aparece" }],
    });
  });

  it("devuelve 502 si el origen responde con error HTTP", async () => {
    vi.stubEnv("ARTICULOS_API_URL", "https://example.test/catalogo.json");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));

    const respuesta = await GET(peticion("terminal"));
    expect(respuesta.status).toBe(502);
    await expect(respuesta.json()).resolves.toHaveProperty("error");
  });

  it("no presenta como válidos dos artículos con el mismo slug", async () => {
    vi.stubEnv("ARTICULOS_API_URL", "https://example.test/catalogo.json");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([datos[0], datos[0]])));

    const respuesta = await GET(peticion("huella"));
    expect(respuesta.status).toBe(502);
  });
});
