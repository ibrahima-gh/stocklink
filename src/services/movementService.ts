import HttpError from '../utils/httpError';
import { createMovement as createMovementRepo, listMovements as listMovementsRepo } from '../repositories/movementRepository';
import { adjustProductStock, findProductById } from '../repositories/productRepository';
import { findWarehouseById, listLocations } from '../repositories/warehouseRepository';
import { CreateMovementInput } from '../validators/movementValidators';

export const createMovement = async (input: CreateMovementInput) => {
  const product = await findProductById(input.productId);
  if (!product) {
    throw new HttpError(404, 'Produit introuvable');
  }

  if (input.warehouseId) {
    const warehouse = await findWarehouseById(input.warehouseId);
    if (!warehouse) {
      throw new HttpError(404, 'Entrepôt introuvable');
    }

    if (input.locationId) {
      const locations = await listLocations(input.warehouseId);
      const locationExists = locations.some((location) => location.id === input.locationId);
      if (!locationExists) {
        throw new HttpError(400, 'La localisation ne correspond pas à cet entrepôt');
      }
    }
  }

  const delta = input.movementType === 'IN' ? input.quantity : -input.quantity;

  const updatedProduct = await adjustProductStock(input.productId, delta);

  if (!updatedProduct) {
    throw new HttpError(400, 'Stock insuffisant pour ce mouvement');
  }

  const movement = await createMovementRepo(
    input.productId,
    input.movementType,
    input.quantity,
    input.warehouseId,
    input.locationId,
    input.note,
  );

  return {
    movement,
    product: updatedProduct,
  };
};

export const listMovements = async () => listMovementsRepo();

export default {
  createMovement,
  listMovements,
};

