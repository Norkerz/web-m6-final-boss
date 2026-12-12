import Link from "next/link";
import { BookOpen, Clock3 } from "lucide-react";
import type { VistaArticulo } from "@/lib/articulos";

export function TarjetaGuia({ articulo }: { articulo: VistaArticulo }) {
  return (
    <Link className="tarjeta-guia" href={`/ayuda/${articulo.slug}`}>
      <BookOpen className="tarjeta-icono" size={20} aria-hidden="true" />
      <div>
        <strong>{articulo.titulo}</strong>
        <p>{articulo.resumen}</p>
        <span className="duracion"><Clock3 size={14} aria-hidden="true" /> {articulo.minutos} min de lectura</span>
      </div>
    </Link>
  );
}
