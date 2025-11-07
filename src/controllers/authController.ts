import { Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { registerUser, loginUser } from '../services/authService';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

export const register = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await registerUser(req.body);
  res.status(201).json({ user });
});

export const login = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const result = await loginUser(req.body);
  res.status(200).json(result);
});

export default {
  register,
  login,
};

