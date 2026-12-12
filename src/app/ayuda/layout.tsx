import Link from "next/link";
import { Categorias } from "@/components/categorias";

export default function AyudaLayout({ children }: LayoutProps<"/ayuda">) {
  return (
    <div className="contenedor marco-ayuda">
      <nav className="migajas" aria-label="Ubicación">
        <Link href="/">Inicio</Link><span aria-hidden="true">/</span><Link href="/ayuda">Centro de ayuda</Link>
      </nav>
      <div className="ayuda-grid">
        <div className="contenido-ayuda">{children}</div>
        <aside className="barra-temas" aria-labelledby="categorias-aside">
          <h2 id="categorias-aside">Categorías de ayuda</h2>
          <Categorias variante="enlaces" />
        </aside>
      </div>
    </div>
  );
}
