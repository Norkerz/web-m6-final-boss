import { z } from "zod";

export const categorias = [
  { id: "biometria", titulo: "Huella y biometría", descripcion: "Lectores de huella y registro biométrico." },
  { id: "credenciales", titulo: "Tarjetas y permisos", descripcion: "Credenciales, horarios y accesos por sede." },
  { id: "terminales", titulo: "Terminales y asistencia", descripcion: "Equipos sin conexión y revisión de marcajes." },
] as const;

const articuloSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  categoria: z.enum(["biometria", "credenciales", "terminales"]),
  titulo: z.string().trim().min(1),
  resumen: z.string().trim().min(1),
  minutos: z.number().int().positive(),
  palabrasClave: z.array(z.string().trim().min(1)),
  pasos: z.array(z.object({
    titulo: z.string().trim().min(1),
    texto: z.string().trim().min(1),
  })).min(1),
  escalado: z.string().trim().min(1),
});

export const catalogoSchema = z.array(articuloSchema).min(1).refine(
  (articulos) => new Set(articulos.map(({ slug }) => slug)).size === articulos.length,
  "Los slugs de los artículos deben ser únicos.",
);

export type Articulo = z.infer<typeof articuloSchema>;
export type Categoria = Articulo["categoria"];
export type VistaArticulo = Pick<Articulo, "slug" | "categoria" | "titulo" | "resumen" | "minutos">;

export const categoriaPorId = {
  biometria: categorias[0],
  credenciales: categorias[1],
  terminales: categorias[2],
} satisfies Record<Categoria, (typeof categorias)[number]>;
