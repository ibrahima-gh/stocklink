import jwt from 'jsonwebtoken';
import type { Secret, SignOptions } from 'jsonwebtoken';
import config from '../config/env';

export type JwtPayload = {
  id: number;
  username: string;
  role: string;
};

const DEFAULT_EXPIRES_IN: SignOptions['expiresIn'] = '1h';
const secret: Secret = config.jwtSecret;

export const signToken = (
  payload: JwtPayload,
  expiresIn: SignOptions['expiresIn'] = DEFAULT_EXPIRES_IN,
): string => {
  const options: SignOptions = {
    expiresIn,
  };
  return jwt.sign(payload, secret, options);
};

export const verifyToken = (token: string): JwtPayload => jwt.verify(token, secret) as JwtPayload;

export default {
  signToken,
  verifyToken,
};

