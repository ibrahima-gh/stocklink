import HttpError from '../utils/httpError';
import { hashPassword, verifyPassword } from '../utils/password';
import { signToken } from '../utils/jwt';
import { createUser, findByUsername } from '../repositories/userRepository';
import { RegisterInput, LoginInput } from '../validators/authValidators';

export const registerUser = async (input: RegisterInput) => {
  const existingUser = await findByUsername(input.username);
  if (existingUser) {
    throw new HttpError(409, 'Le nom d’utilisateur est déjà utilisé');
  }

  const passwordHash = await hashPassword(input.password);
  const user = await createUser(input.username, passwordHash, input.role ?? 'user');

  return {
    id: user.id,
    username: user.username,
    role: user.role,
    createdAt: user.created_at,
  };
};

export const loginUser = async (input: LoginInput) => {
  const user = await findByUsername(input.username);
  if (!user) {
    throw new HttpError(401, 'Identifiants invalides');
  }

  const isValid = await verifyPassword(input.password, user.password_hash);
  if (!isValid) {
    throw new HttpError(401, 'Identifiants invalides');
  }

  const token = signToken({
    id: user.id,
    username: user.username,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  };
};

export default {
  registerUser,
  loginUser,
};

