import Link from "next/link";

export default function GuiaNoEncontrada() {
  return (
    <section className="estado-pagina">
      <p className="etiqueta-categoria">404</p>
      <h1>No encontramos esa guía</h1>
      <p>Revisa la dirección o vuelve al centro de ayuda para buscar otra guía.</p>
      <Link className="boton boton-principal" href="/ayuda">Ver todas las guías</Link>
    </section>
  );
}
