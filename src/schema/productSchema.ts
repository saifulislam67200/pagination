import z from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Name minimum 3 chracters"),
  description: z.string().min(10),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  inStock: z.boolean(),
  quantity: z.number().min(0),
  category: z.string().min(2),
  images: z.string()
})