import { describe, expect, it } from "vitest";
import datos from "../data/articulos.json";
import { catalogoSchema } from "./articulos";
import { buscarArticulos } from "./busqueda";

const catalogo = catalogoSchema.parse(datos);

describe("buscarArticulos", () => {
  it("encuentra términos aunque cambien las tildes, mayúsculas y espacios", () => {
    const resultados = buscarArticulos(catalogo, "   REGISTRO    BIOMETRICO   ");
    expect(resultados.map(({ slug }) => slug)).toEqual(["actualizar-registro-biometrico"]);
  });

  it("exige que estén todos los términos, aunque no estén seguidos", () => {
    const resultados = buscarArticulos(catalogo, "sede horario");
    expect(resultados.map(({ slug }) => slug)).toEqual(["acceso-en-otra-sede"]);
  });

  it("devuelve una lista vacía para consultas sin coincidencias o sin palabras", () => {
    expect(buscarArticulos(catalogo, "fotocopiadora")).toEqual([]);
    expect(buscarArticulos(catalogo, " … ")).toEqual([]);
  });

  it("solo devuelve la información que utiliza la tarjeta", () => {
    const [resultado] = buscarArticulos(catalogo, "fichaje");
    expect(resultado).toEqual({
      slug: "registro-asistencia-no-aparece",
      categoria: "terminales",
      titulo: "Mi registro de asistencia no aparece",
      resumen: "Comprueba la confirmación del terminal y prepara los datos para solicitar una revisión.",
      minutos: 2,
    });
  });
});
