import { newDb } from 'pg-mem';
import { Pool } from 'pg';
import runMigrations from '../src/db/migrations';
import { setPool, getPool, closePool } from '../src/db/pool';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test-secret';
process.env.CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:3000';

let pool: Pool;

beforeAll(async () => {
  const db = newDb({
    autoCreateForeignKeyIndices: true,
  });

  const adapter = db.adapters.createPg();
  pool = new adapter.Pool();

  setPool(pool);

  await runMigrations();
});

afterEach(async () => {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    await client.query('DELETE FROM movements;');
    await client.query('DELETE FROM locations;');
    await client.query('DELETE FROM warehouses;');
    await client.query('DELETE FROM products;');
    await client.query('DELETE FROM users;');

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
});

afterAll(async () => {
  await closePool();
});

