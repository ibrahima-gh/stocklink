import { Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { createMovement as createMovementService, listMovements } from '../services/movementService';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

export const listAllMovements = asyncHandler(async (_req, res: Response) => {
  const movements = await listMovements();
  res.status(200).json({ movements });
});

export const createMovement = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const result = await createMovementService(req.body);
  res.status(201).json(result);
});

export default {
  listAllMovements,
  createMovement,
};

