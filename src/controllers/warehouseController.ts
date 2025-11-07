import { Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import {
  getWarehouses,
  addWarehouse,
  getWarehouseLocations,
  addLocation,
  editLocation,
} from '../services/warehouseService';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

export const listWarehousesController = asyncHandler(async (_req, res: Response) => {
  const warehouses = await getWarehouses();
  res.status(200).json({ warehouses });
});

export const createWarehouseController = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const warehouse = await addWarehouse(req.body);
  res.status(201).json({ warehouse });
});

export const listLocationsController = asyncHandler(async (req, res: Response) => {
  const warehouseId = Number(req.params.id);
  const locations = await getWarehouseLocations(warehouseId);
  res.status(200).json({ locations });
});

export const createLocationController = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const warehouseId = Number(req.params.id);
  const location = await addLocation(warehouseId, req.body);
  res.status(201).json({ location });
});

export const updateLocationController = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const warehouseId = Number(req.params.id);
  const location = await editLocation(warehouseId, req.body);
  res.status(200).json({ location });
});

export default {
  listWarehousesController,
  createWarehouseController,
  listLocationsController,
  createLocationController,
  updateLocationController,
};

