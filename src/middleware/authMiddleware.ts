import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import HttpError from '../utils/httpError';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    username: string;
    role: string;
  };
}

export const authMiddleware = (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    throw new HttpError(401, 'Token manquant ou invalide');
  }

  const token = authorization.replace('Bearer ', '').trim();

  try {
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    throw new HttpError(401, 'Token invalide ou expiré');
  }
};

export default authMiddleware;

