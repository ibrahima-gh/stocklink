import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './authMiddleware';
import HttpError from '../utils/httpError';

export const isAdmin = (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
  if (!req.user) {
    throw new HttpError(401, "Authentification requise");
  }

  if (req.user.role !== 'admin') {
    throw new HttpError(403, "Accès refusé: rôle administrateur requis");
  }

  next();
};

export default isAdmin;

