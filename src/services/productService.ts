import HttpError from '../utils/httpError';
import {
  listProducts,
  createProduct as createProductRepo,
  findProductById,
  findProductBySku,
  updateProduct as updateProductRepo,
  deleteProduct as deleteProductRepo,
} from '../repositories/productRepository';
import { CreateProductInput, UpdateProductInput } from '../validators/productValidators';

export const getAllProducts = async () => listProducts();

export const createProduct = async (input: CreateProductInput) => {
  if (input.sku) {
    const existingSku = await findProductBySku(input.sku);
    if (existingSku) {
      throw new HttpError(409, 'Le SKU existe déjà');
    }
  }

  const product = await createProductRepo(input.name, input.sku, input.description, input.stock ?? 0);
  return product;
};

export const updateProduct = async (id: number, input: UpdateProductInput) => {
  const product = await findProductById(id);
  if (!product) {
    throw new HttpError(404, 'Produit introuvable');
  }

  if (input.sku && input.sku !== product.sku) {
    const existingSku = await findProductBySku(input.sku);
    if (existingSku && existingSku.id !== id) {
      throw new HttpError(409, 'Le SKU existe déjà');
    }
  }

  const changes: Parameters<typeof updateProductRepo>[1] = {};

  if (input.name !== undefined) {
    changes.name = input.name;
  }

  if (input.sku !== undefined) {
    changes.sku = input.sku ?? null;
  }

  if (input.description !== undefined) {
    changes.description = input.description ?? null;
  }

  if (input.stock !== undefined) {
    changes.stock = input.stock;
  }

  const updated = await updateProductRepo(id, changes);

  return updated ?? product;
};

export const deleteProduct = async (id: number) => {
  const product = await findProductById(id);
  if (!product) {
    throw new HttpError(404, 'Produit introuvable');
  }

  await deleteProductRepo(id);
};

export const getProductById = async (id: number) => {
  const product = await findProductById(id);
  if (!product) {
    throw new HttpError(404, 'Produit introuvable');
  }
  return product;
};

export default {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById,
};

