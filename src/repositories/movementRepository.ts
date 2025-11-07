import { query } from '../db/pool';
import { Movement } from '../types';

export const createMovement = async (
  productId: number,
  movementType: 'IN' | 'OUT',
  quantity: number,
  warehouseId?: number,
  locationId?: number,
  note?: string,
): Promise<Movement> => {
  const result = await query<Movement>(
    `
      INSERT INTO movements (product_id, movement_type, quantity, warehouse_id, location_id, note)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
    [productId, movementType, quantity, warehouseId ?? null, locationId ?? null, note ?? null],
  );

  const movement = result.rows[0];

  if (!movement) {
    throw new Error('Échec de la création du mouvement');
  }

  return movement;
};

export const listMovements = async (): Promise<Movement[]> => {
  const result = await query<Movement>(
    `
      SELECT * FROM movements
      ORDER BY created_at DESC
    `,
  );

  return result.rows;
};

export default {
  createMovement,
  listMovements,
};

