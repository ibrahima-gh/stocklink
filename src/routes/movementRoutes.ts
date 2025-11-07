import { Router } from 'express';
import { listAllMovements, createMovement } from '../controllers/movementController';
import authMiddleware from '../middleware/authMiddleware';
import { validate } from '../middleware/validationMiddleware';
import { createMovementSchema } from '../validators/movementValidators';

const router = Router();

router.get('/', listAllMovements);
router.post('/', authMiddleware, validate(createMovementSchema), createMovement);

export default router;

