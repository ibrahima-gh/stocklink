import { z } from 'zod';

export const warehouseIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createWarehouseSchema = z.object({
  name: z.string().min(2).max(120),
  address: z.string().max(255).optional(),
});

export const createLocationSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(255).optional(),
});

export const updateLocationSchema = z.object({
  locationId: z.coerce.number().int().positive(),
  name: z.string().min(2).max(120).optional(),
  description: z.string().max(255).optional(),
});

export type CreateWarehouseInput = z.infer<typeof createWarehouseSchema>;
export type CreateLocationInput = z.infer<typeof createLocationSchema>;

