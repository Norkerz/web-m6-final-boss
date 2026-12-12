import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, LifeBuoy } from "lucide-react";
import { TarjetaGuia } from "@/components/tarjeta-guia";
import { categoriaPorId } from "@/lib/articulos";
import { obtenerArticulos } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Guía de acceso" };

export default async function ArticuloPage({ params }: PageProps<"/ayuda/[slug]">) {
  const { slug } = await params;
  const articulos = await obtenerArticulos();
  const articulo = articulos.find((guia) => guia.slug === slug);

  if (!articulo) notFound();

  const categoria = categoriaPorId[articulo.categoria];
  const relacionadas = articulos.filter((guia) => guia.categoria === articulo.categoria && guia.slug !== slug).slice(0, 2);

  return (
    <article className="articulo">
      <header className="encabezado-ayuda articulo-encabezado">
        <Link className="etiqueta-categoria" href={`/ayuda#${categoria.id}`}>{categoria.titulo}</Link>
        <h1>{articulo.titulo}</h1>
        <p>{articulo.resumen}</p>
        <span className="duracion"><Clock3 size={15} aria-hidden="true" /> {articulo.minutos} min de lectura</span>
      </header>
      <section className="articulo-pasos" aria-labelledby="pasos-guia">
        <h2 id="pasos-guia">Qué puedes hacer</h2>
        <ol>
          {articulo.pasos.map((paso, indice) => (
            <li key={`${indice}-${paso.titulo}`}>
              <span aria-hidden="true" className="paso-numero">{indice + 1}</span>
              <div><h3>{paso.titulo}</h3><p>{paso.texto}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <aside className="bloque-soporte">
        <LifeBuoy size={24} aria-hidden="true" />
        <div><h2>Si el problema continúa</h2><p>{articulo.escalado}</p></div>
      </aside>
      {relacionadas.length > 0 && (
        <section className="grupo-guias" aria-labelledby="relacionadas">
          <h2 id="relacionadas">Guías relacionadas</h2>
          <ul className="lista-guias">
            {relacionadas.map((guia) => <li key={guia.slug}><TarjetaGuia articulo={guia} /></li>)}
          </ul>
        </section>
      )}
      <Link className="boton boton-secundario" href="/ayuda">Volver a todas las guías</Link>
    </article>
  );
}
