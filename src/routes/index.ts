import { Router } from 'express';
import authRoutes from './authRoutes';
import productRoutes from './productRoutes';
import movementRoutes from './movementRoutes';
import warehouseRoutes from './warehouseRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/movements', movementRoutes);
router.use('/warehouses', warehouseRoutes);

export default router;

