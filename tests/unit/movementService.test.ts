import { createProduct } from '../../src/services/productService';
import { createMovement } from '../../src/services/movementService';
import HttpError from '../../src/utils/httpError';

describe('movementService', () => {
  it('augmente le stock lors dun mouvement IN', async () => {
    const product = await createProduct({
      name: 'Produit Test IN',
      sku: `SKU-IN-${Date.now()}`,
      stock: 5,
    });

    const result = await createMovement({
      productId: product.id,
      movementType: 'IN',
      quantity: 10,
    });

    expect(result.product.stock).toBe(15);
    expect(result.movement.quantity).toBe(10);
    expect(result.movement.movement_type).toBe('IN');
  });

  it('rejette un mouvement OUT si le stock est insuffisant', async () => {
    const product = await createProduct({
      name: 'Produit Test OUT',
      sku: `SKU-OUT-${Date.now()}`,
      stock: 2,
    });

    await expect(
      createMovement({
        productId: product.id,
        movementType: 'OUT',
        quantity: 5,
      }),
    ).rejects.toBeInstanceOf(HttpError);
  });
});

