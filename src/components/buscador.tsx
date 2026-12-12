"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { MAXIMO_CONSULTA, type RespuestaBusqueda } from "@/lib/busqueda";
import { TarjetaGuia } from "./tarjeta-guia";

type Estado =
  | { tipo: "inicial" }
  | { tipo: "cargando" }
  | { tipo: "error"; mensaje: string }
  | { tipo: "resultado"; consulta: string; resultados: RespuestaBusqueda["resultados"] };

export function Buscador() {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const cargando = estado.tipo === "cargando";

  async function buscar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const consulta = texto.trim();

    if (!consulta) {
      setEstado({ tipo: "error", mensaje: "Escribe un término para buscar una guía." });
      return;
    }

    setEstado({ tipo: "cargando" });

    try {
      const parametros = new URLSearchParams({ q: consulta });
      const respuesta = await fetch(`/api/buscar?${parametros}`, { signal: AbortSignal.timeout(8_000) });

      if (!respuesta.ok) {
        const mensaje = respuesta.status === 400
          ? "Usa al menos una letra o un número en la búsqueda."
          : "No se pudo consultar el catálogo. Inténtalo de nuevo.";
        setEstado({ tipo: "error", mensaje });
        return;
      }

      const datos: RespuestaBusqueda = await respuesta.json();
      setEstado({ tipo: "resultado", consulta, resultados: datos.resultados });
    } catch {
      setEstado({ tipo: "error", mensaje: "No se pudo conectar con el buscador. Inténtalo de nuevo." });
    }
  }

  return (
    <section id="buscar" className="buscador" aria-labelledby="titular-buscar">
      <h2 id="titular-buscar">Busca por problema</h2>
      <form className="formulario-busqueda" role="search" onSubmit={buscar}>
        <label className="sr-only" htmlFor="consulta">Buscar en las guías</label>
        <input
          id="consulta"
          name="q"
          type="search"
          placeholder="Ej. tarjeta, huella o terminal"
          value={texto}
          maxLength={MAXIMO_CONSULTA}
          readOnly={cargando}
          onChange={(evento) => {
            setTexto(evento.target.value);
            if (estado.tipo === "error") setEstado({ tipo: "inicial" });
          }}
        />
        <button className="boton boton-principal" type="submit" disabled={cargando}>
          <Search size={17} aria-hidden="true" /> {cargando ? "Buscando…" : "Buscar"}
        </button>
      </form>

      <p className="estado-busqueda" role="status">
        {cargando && "Consultando las guías…"}
        {estado.tipo === "resultado" && (estado.resultados.length === 0
          ? `No encontramos guías para «${estado.consulta}». Prueba con otro término.`
          : `${estado.resultados.length} ${estado.resultados.length === 1 ? "guía" : "guías"} para «${estado.consulta}».`)}
      </p>
      {estado.tipo === "error" && <p className="error-busqueda" role="alert">{estado.mensaje}</p>}
      {estado.tipo === "resultado" && estado.resultados.length > 0 && (
        <ul className="lista-guias resultados-busqueda" aria-label="Resultados de búsqueda">
          {estado.resultados.map((articulo) => <li key={articulo.slug}><TarjetaGuia articulo={articulo} /></li>)}
        </ul>
      )}
    </section>
  );
}
