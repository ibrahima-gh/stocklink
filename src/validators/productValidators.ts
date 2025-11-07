import { z } from 'zod';

export const productBaseSchema = {
  name: z.string().min(2).max(150),
  sku: z
    .string()
    .min(3)
    .max(80)
    .regex(/^[a-zA-Z0-9-_]+$/, 'Le SKU doit être alphanumérique')
    .optional(),
  description: z.string().max(500).optional(),
  stock: z.coerce.number().int().min(0).optional(),
};

export const createProductSchema = z.object({
  ...productBaseSchema,
  stock: z.coerce.number().int().min(0).default(0),
});

export const updateProductSchema = z.object({
  ...productBaseSchema,
});

export const productIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

