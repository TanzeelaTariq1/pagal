import express from 'express';
import { getOrders, placeOrder, updateOrder } from '../controllers/orderController';
import { authenticate, isAdmin } from '../middleware/auth';

const router = express.Router();

router.get('/', authenticate, getOrders);
router.post('/', authenticate, placeOrder);
router.put('/:id', authenticate, isAdmin, updateOrder);

export default router;

