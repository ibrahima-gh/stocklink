import { query } from '../db/pool';
import { Location, Warehouse } from '../types';

export const listWarehouses = async (): Promise<Warehouse[]> => {
  const result = await query<Warehouse>(`SELECT * FROM warehouses ORDER BY id ASC`);
  return result.rows;
};

export const createWarehouse = async (name: string, address?: string): Promise<Warehouse> => {
  const result = await query<Warehouse>(
    `
      INSERT INTO warehouses (name, address)
      VALUES ($1, $2)
      RETURNING *
    `,
    [name, address ?? null],
  );
  const warehouse = result.rows[0];

  if (!warehouse) {
    throw new Error("Échec de la création de l'entrepôt");
  }

  return warehouse;
};

export const findWarehouseById = async (id: number): Promise<Warehouse | undefined> => {
  const result = await query<Warehouse>(`SELECT * FROM warehouses WHERE id = $1`, [id]);
  return result.rows[0];
};

export const listLocations = async (warehouseId: number): Promise<Location[]> => {
  const result = await query<Location>(
    `
      SELECT * FROM locations
      WHERE warehouse_id = $1
      ORDER BY id ASC
    `,
    [warehouseId],
  );

  return result.rows;
};

export const createLocation = async (
  warehouseId: number,
  name: string,
  description?: string,
): Promise<Location> => {
  const result = await query<Location>(
    `
      INSERT INTO locations (warehouse_id, name, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `,
    [warehouseId, name, description ?? null],
  );

  const location = result.rows[0];

  if (!location) {
    throw new Error('Échec de la création de la localisation');
  }

  return location;
};

export const updateLocation = async (
  warehouseId: number,
  locationId: number,
  changes: { name?: string; description?: string },
): Promise<Location | undefined> => {
  const fields: string[] = [];
  const values: unknown[] = [];
  let index = 1;

  if (changes.name !== undefined) {
    fields.push(`name = $${index++}`);
    values.push(changes.name);
  }

  if (changes.description !== undefined) {
    fields.push(`description = $${index++}`);
    values.push(changes.description ?? null);
  }

  if (!fields.length) {
    const result = await query<Location>(`SELECT * FROM locations WHERE id = $1 AND warehouse_id = $2`, [
      locationId,
      warehouseId,
    ]);
    return result.rows[0];
  }

  fields.push(`updated_at = NOW()`);
  values.push(locationId);
  values.push(warehouseId);

  const result = await query<Location>(
    `
      UPDATE locations
      SET ${fields.join(', ')}
      WHERE id = $${index++} AND warehouse_id = $${index}
      RETURNING *
    `,
    values,
  );

  return result.rows[0];
};

export default {
  listWarehouses,
  createWarehouse,
  findWarehouseById,
  listLocations,
  createLocation,
  updateLocation,
};

