import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BA Ayuda | Centro de ayuda", template: "%s | BA Ayuda" },
  description: "Guías de autoservicio para resolver incidencias de control de accesos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>
        <a className="salto" href="#contenido">Saltar al contenido</a>
        <header className="cabecera">
          <div className="contenedor cabecera-interior">
            <Link href="/" className="marca" aria-label="BA Ayuda, inicio">
              <Image src="/biometria-aplicada.png" width={93} height={53} alt="" preload />
              <span>Centro de ayuda</span>
            </Link>
            <nav aria-label="Navegación principal" className="nav-principal">
              <Link href="/">Inicio</Link>
              <Link href="/ayuda" className="boton boton-nav">Explorar guías</Link>
            </nav>
          </div>
        </header>
        <main id="contenido" tabIndex={-1}>{children}</main>
        <footer className="pie">
          <div className="contenedor pie-interior">
            <strong>BA Ayuda</strong>
            <p>Proyecto académico · Guías de demostración</p>
            <Link href="/ayuda">Centro de ayuda</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
