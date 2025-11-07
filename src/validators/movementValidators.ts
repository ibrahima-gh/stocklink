import { z } from 'zod';

export const createMovementSchema = z.object({
  productId: z.coerce.number().int().positive(),
  warehouseId: z.coerce.number().int().positive().optional(),
  locationId: z.coerce.number().int().positive().optional(),
  movementType: z.enum(['IN', 'OUT']),
  quantity: z.coerce.number().int().positive(),
  note: z.string().max(255).optional(),
});

export type CreateMovementInput = z.infer<typeof createMovementSchema>;

