import { Request, Response, NextFunction, RequestHandler } from 'express';

export const asyncHandler =
  <P extends RequestHandler>(handler: P): RequestHandler =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };

export default asyncHandler;

