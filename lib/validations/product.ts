import * as z from "zod"

export const productSchema = z.object({
  name: z.string().min(3, {
    message: "El nombre debe tener al menos 3 caracteres.",
  }),
  description: z.string().optional(),
  price: z.coerce.number().min(0.01, {
    message: "El precio debe ser mayor a 0.",
  }),
  stock: z.coerce.number().int().min(0, {
    message: "El stock no puede ser negativo.",
  }),
  category: z.string().min(1, {
    message: "Debes seleccionar o escribir una categoría.",
  }),
  image_url: z.string().url({
    message: "Debe ser una URL válida (ej: https://...)",
  }).optional().or(z.literal('')),
})

export type ProductSchema = z.infer<typeof productSchema>