import type { Metadata } from "next";
import { connection } from "next/server";
import { Buscador } from "@/components/buscador";
import { TarjetaGuia } from "@/components/tarjeta-guia";
import { categorias } from "@/lib/articulos";
import { obtenerArticulos } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Guías de acceso" };

export default async function CatalogoPage() {
  await connection();
  const articulos = await obtenerArticulos();

  return (
    <>
      <div className="encabezado-ayuda">
        <h1>Guías de acceso</h1>
        <p>Encuentra instrucciones para resolver incidencias habituales de control de accesos.</p>
      </div>
      <Buscador />
      <div className="catalogo">
        {categorias.map((categoria) => {
          const guias = articulos.filter((articulo) => articulo.categoria === categoria.id);
          return (
            <section id={categoria.id} key={categoria.id} className="grupo-guias">
              <h2>{categoria.titulo}</h2>
              {guias.length === 0 ? <p>Todavía no hay guías en esta categoría.</p> : (
                <ul className="lista-guias">
                  {guias.map((articulo) => <li key={articulo.slug}><TarjetaGuia articulo={articulo} /></li>)}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
