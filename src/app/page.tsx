import Link from "next/link";
import { BookOpen, Fingerprint, LifeBuoy, ScanLine, ShieldCheck } from "lucide-react";
import { Categorias } from "@/components/categorias";

export default function Inicio() {
  return (
    <>
      <section className="portada" aria-labelledby="titular">
        <div className="contenedor portada-grid">
          <div className="portada-texto">
            <p className="ceja"><ShieldCheck size={17} aria-hidden="true" /> Soporte de control de accesos</p>
            <h1 id="titular">Resuelve problemas<br className="salto-portada" /> de <span>acceso.</span></h1>
            <p>Consulta guías paso a paso para tu tarjeta, huella o terminal y descubre qué información aportar si necesitas ayuda.</p>
            <Link className="boton boton-principal" href="/ayuda#buscar">
              <BookOpen size={19} aria-hidden="true" /> Buscar una guía
            </Link>
          </div>
          <div className="grafico-acceso" aria-hidden="true">
            <div className="anillo anillo-exterior" />
            <div className="anillo anillo-interior" />
            <div className="terminal">
              <ScanLine size={110} strokeWidth={0.75} className="terminal-marco" />
              <Fingerprint size={58} strokeWidth={1.25} className="terminal-huella" />
              <span className="terminal-led" />
            </div>
            <div className="grafico-etiqueta"><ShieldCheck size={16} /> Control de accesos</div>
          </div>
        </div>
      </section>
      <section className="contenedor zonas" aria-labelledby="temas">
        <div className="encabezado-seccion">
          <h2 id="temas">Explora por tema</h2>
          <p>Elige la categoría que describe tu incidencia.</p>
        </div>
        <Categorias variante="tarjetas" />
      </section>
      <aside className="contenedor bloque-soporte">
        <LifeBuoy size={24} aria-hidden="true" />
        <div>
          <h2>¿El problema continúa?</h2>
          <p>Contacta con el responsable de accesos de tu organización e indica el lugar, la hora y el mensaje del equipo.</p>
        </div>
      </aside>
    </>
  );
}
