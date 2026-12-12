"use client";

import Link from "next/link";
import type { ErrorInfo } from "next/error";

export default function ErrorAyuda({ retry }: ErrorInfo) {
  return (
    <section className="estado-pagina">
      <h1>No pudimos cargar las guías</h1>
      <p>Ha fallado la consulta al catálogo. Puedes volver a intentarlo en unos instantes.</p>
      <div className="acciones">
        <button type="button" className="boton boton-principal" onClick={retry}>Reintentar</button>
        <Link className="boton boton-secundario" href="/">Volver al inicio</Link>
      </div>
    </section>
  );
}
