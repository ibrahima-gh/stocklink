import { ZodTypeAny } from 'zod';
import { Request, Response, NextFunction } from 'express';

type ValidationTarget = 'body' | 'query' | 'params';

export const validate =
  (schema: ZodTypeAny, target: ValidationTarget = 'body') =>
  (req: Request, _res: Response, next: NextFunction): void => {
    schema.parse(req[target]);
    next();
  };

export default validate;

