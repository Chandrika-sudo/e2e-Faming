import express from 'express';
import {
  createOrder,
  getFarmerOrders,
  getBuyerOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/farmer', protect, getFarmerOrders);
router.get('/buyer', protect, getBuyerOrders);
router.put('/:id/status', protect, updateOrderStatus);

export default router;
