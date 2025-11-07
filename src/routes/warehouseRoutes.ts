import { Router } from 'express';
import {
  listWarehousesController,
  createWarehouseController,
  listLocationsController,
  createLocationController,
  updateLocationController,
} from '../controllers/warehouseController';
import authMiddleware from '../middleware/authMiddleware';
import { validate } from '../middleware/validationMiddleware';
import {
  createWarehouseSchema,
  warehouseIdParamSchema,
  createLocationSchema,
  updateLocationSchema,
} from '../validators/warehouseValidators';

const router = Router();

router.get('/', listWarehousesController);
router.post('/', authMiddleware, validate(createWarehouseSchema), createWarehouseController);

router.get('/:id/locations', validate(warehouseIdParamSchema, 'params'), listLocationsController);
router.post(
  '/:id/locations',
  authMiddleware,
  validate(warehouseIdParamSchema, 'params'),
  validate(createLocationSchema),
  createLocationController,
);
router.put(
  '/:id/locations',
  authMiddleware,
  validate(warehouseIdParamSchema, 'params'),
  validate(updateLocationSchema),
  updateLocationController,
);

export default router;

