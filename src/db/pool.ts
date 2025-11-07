import { Pool, PoolConfig, QueryResult, QueryResultRow } from 'pg';
import config from '../config/env';

let pool: Pool | null = null;

const buildPoolConfig = (): PoolConfig => {
  if (config.database.connectionString) {
    return {
      connectionString: config.database.connectionString,
    };
  }

  return {
    host: config.database.host ?? 'localhost',
    port: config.database.port ?? 5432,
    user: config.database.user ?? 'postgres',
    password: config.database.password ?? 'postgres',
    database: config.database.database ?? 'stocklink',
  };
};

export const initPool = (overridePool?: Pool): Pool => {
  if (overridePool) {
    pool = overridePool;
    return pool;
  }

  if (!pool) {
    pool = new Pool(buildPoolConfig());
  }

  return pool!;
};

export const setPool = (customPool: Pool): void => {
  pool = customPool;
};

export const getPool = (): Pool => {
  if (!pool) {
    return initPool();
  }

  return pool;
};

export const closePool = async (): Promise<void> => {
  if (pool) {
    await pool.end();
    pool = null;
  }
};

export const query = async <T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> =>
  getPool().query<T>(text, params);

export default {
  initPool,
  getPool,
  closePool,
  query,
  setPool,
};

