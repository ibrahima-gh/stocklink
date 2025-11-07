import { Request, Response, NextFunction } from 'express';
import { isHttpError } from '../utils/httpError';
import { ZodError } from 'zod';

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Validation invalide',
      issues: error.issues,
    });
    return;
  }

  if (isHttpError(error)) {
    res.status(error.statusCode).json({
      message: error.message,
      details: error.details,
    });
    return;
  }

  console.error('[Erreur serveur]', error);

  res.status(500).json({
    message: 'Erreur interne du serveur',
  });
};

export default errorHandler;

