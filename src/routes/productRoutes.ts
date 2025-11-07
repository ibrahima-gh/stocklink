import { Router } from 'express';
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import authMiddleware from '../middleware/authMiddleware';
import isAdmin from '../middleware/isAdmin';
import { validate } from '../middleware/validationMiddleware';
import { createProductSchema, productIdParamSchema, updateProductSchema } from '../validators/productValidators';

const router = Router();

router.get('/', listProducts);
router.get('/:id', validate(productIdParamSchema, 'params'), getProduct);
router.post('/', authMiddleware, validate(createProductSchema), createProduct);
router.put('/:id', authMiddleware, validate(productIdParamSchema, 'params'), validate(updateProductSchema), updateProduct);
router.delete('/:id', authMiddleware, isAdmin, validate(productIdParamSchema, 'params'), deleteProduct);

export default router;

