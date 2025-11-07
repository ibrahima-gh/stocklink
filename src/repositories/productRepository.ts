import { query } from '../db/pool';
import { Product } from '../types';

export const listProducts = async (): Promise<Product[]> => {
  const result = await query<Product>(`SELECT * FROM products ORDER BY id ASC`);
  return result.rows;
};

export const createProduct = async (
  name: string,
  sku: string | undefined,
  description: string | undefined,
  stock: number,
): Promise<Product> => {
  const result = await query<Product>(
    `
      INSERT INTO products (name, sku, description, stock)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `,
    [name, sku ?? null, description ?? null, stock],
  );
  const product = result.rows[0];

  if (!product) {
    throw new Error('Échec de la création du produit');
  }

  return product;
};

export const findProductById = async (id: number): Promise<Product | undefined> => {
  const result = await query<Product>(`SELECT * FROM products WHERE id = $1`, [id]);
  return result.rows[0];
};

export const findProductBySku = async (sku: string): Promise<Product | undefined> => {
  const result = await query<Product>(`SELECT * FROM products WHERE sku = $1`, [sku]);
  return result.rows[0];
};

export const updateProduct = async (
  id: number,
  changes: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>,
): Promise<Product | undefined> => {
  const fields: string[] = [];
  const values: unknown[] = [];

  let index = 1;

  if (changes.name !== undefined) {
    fields.push(`name = $${index++}`);
    values.push(changes.name);
  }

  if (changes.sku !== undefined) {
    fields.push(`sku = $${index++}`);
    values.push(changes.sku ?? null);
  }

  if (changes.description !== undefined) {
    fields.push(`description = $${index++}`);
    values.push(changes.description ?? null);
  }

  if (changes.stock !== undefined) {
    fields.push(`stock = $${index++}`);
    values.push(changes.stock);
  }

  if (!fields.length) {
    const result = await query<Product>(`SELECT * FROM products WHERE id = $1`, [id]);
    return result.rows[0];
  }

  fields.push(`updated_at = NOW()`);

  values.push(id);

  const result = await query<Product>(
    `
      UPDATE products
      SET ${fields.join(', ')}
      WHERE id = $${index}
      RETURNING *
    `,
    values,
  );

  return result.rows[0];
};

export const deleteProduct = async (id: number): Promise<void> => {
  await query(`DELETE FROM products WHERE id = $1`, [id]);
};

export const adjustProductStock = async (id: number, delta: number): Promise<Product | undefined> => {
  const result = await query<Product>(
    `
      UPDATE products
      SET stock = stock + $1,
          updated_at = NOW()
      WHERE id = $2
        AND stock + $1 >= 0
      RETURNING *
    `,
    [delta, id],
  );

  return result.rows[0];
};

export default {
  listProducts,
  createProduct,
  findProductById,
  findProductBySku,
  updateProduct,
  deleteProduct,
  adjustProductStock,
};

