import { query } from '../db/pool';
import { User } from '../types';

export const createUser = async (
  username: string,
  passwordHash: string,
  role: 'user' | 'admin' = 'user',
): Promise<User> => {
  const result = await query<User>(
    `
    INSERT INTO users (username, password_hash, role)
    VALUES ($1, $2, $3)
    RETURNING *
  `,
    [username, passwordHash, role],
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error("Échec de la création de l'utilisateur");
  }

  return user;
};

export const findByUsername = async (username: string): Promise<User | undefined> => {
  const result = await query<User>(`SELECT * FROM users WHERE username = $1`, [username]);
  return result.rows[0];
};

export const findById = async (id: number): Promise<User | undefined> => {
  const result = await query<User>(`SELECT * FROM users WHERE id = $1`, [id]);
  return result.rows[0];
};

export default {
  createUser,
  findByUsername,
  findById,
};

