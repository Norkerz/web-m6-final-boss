import Link from "next/link";
import { CreditCard, Fingerprint, ScanLine } from "lucide-react";
import { categorias } from "@/lib/articulos";

const iconos = {
  biometria: Fingerprint,
  credenciales: CreditCard,
  terminales: ScanLine,
};

export function Categorias({ variante }: { variante: "tarjetas" | "enlaces" }) {
  const tarjetas = variante === "tarjetas";
  return (
    <ul className={tarjetas ? "temas-grid" : "enlaces-temas"}>
      {categorias.map(({ id, titulo, descripcion }) => {
        const Icono = iconos[id];
        return (
          <li key={id}>
            <Link className={tarjetas ? "tarjeta-tema" : "enlace-tema"} href={`/ayuda#${id}`}>
              <span className="icono-tema"><Icono size={23} strokeWidth={1.7} aria-hidden="true" /></span>
              <span>
                <strong>{titulo}</strong>
                {tarjetas && <span className="tema-descripcion">{descripcion}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
