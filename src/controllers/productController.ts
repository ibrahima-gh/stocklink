import { Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import {
  getAllProducts,
  createProduct as createProductService,
  updateProduct as updateProductService,
  deleteProduct as deleteProductService,
  getProductById,
} from '../services/productService';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

export const listProducts = asyncHandler(async (_req, res: Response) => {
  const products = await getAllProducts();
  res.status(200).json({ products });
});

export const getProduct = asyncHandler(async (req, res: Response) => {
  const product = await getProductById(Number(req.params.id));
  res.status(200).json({ product });
});

export const createProduct = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const product = await createProductService(req.body);
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res: Response) => {
  const product = await updateProductService(Number(req.params.id), req.body);
  res.status(200).json({ product });
});

export const deleteProduct = asyncHandler(async (req, res: Response) => {
  await deleteProductService(Number(req.params.id));
  res.status(204).send();
});

export default {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};

