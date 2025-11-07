import HttpError from '../utils/httpError';
import {
  createWarehouse as createWarehouseRepo,
  listWarehouses,
  findWarehouseById,
  listLocations,
  createLocation as createLocationRepo,
  updateLocation as updateLocationRepo,
} from '../repositories/warehouseRepository';
import {
  CreateLocationInput,
  CreateWarehouseInput,
  updateLocationSchema,
} from '../validators/warehouseValidators';

export const getWarehouses = async () => listWarehouses();

export const addWarehouse = async (input: CreateWarehouseInput) => {
  const warehouse = await createWarehouseRepo(input.name, input.address);
  return warehouse;
};

export const getWarehouseLocations = async (warehouseId: number) => {
  const warehouse = await findWarehouseById(warehouseId);
  if (!warehouse) {
    throw new HttpError(404, 'Entrepôt introuvable');
  }

  return listLocations(warehouseId);
};

export const addLocation = async (warehouseId: number, input: CreateLocationInput) => {
  const warehouse = await findWarehouseById(warehouseId);
  if (!warehouse) {
    throw new HttpError(404, 'Entrepôt introuvable');
  }

  const location = await createLocationRepo(warehouseId, input.name, input.description);
  return location;
};

export const editLocation = async (
  warehouseId: number,
  payload: {
    locationId: number;
    name?: string;
    description?: string;
  },
) => {
  updateLocationSchema.parse(payload);

  const warehouse = await findWarehouseById(warehouseId);
  if (!warehouse) {
    throw new HttpError(404, 'Entrepôt introuvable');
  }

  const changes: { name?: string; description?: string } = {};

  if (payload.name !== undefined) {
    changes.name = payload.name;
  }

  if (payload.description !== undefined) {
    changes.description = payload.description;
  }

  const updated = await updateLocationRepo(warehouseId, payload.locationId, changes);

  if (!updated) {
    throw new HttpError(404, 'Localisation introuvable pour cet entrepôt');
  }

  return updated;
};

export default {
  getWarehouses,
  addWarehouse,
  getWarehouseLocations,
  addLocation,
  editLocation,
};

