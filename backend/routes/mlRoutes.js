import express from 'express';
import {
  predictPrice,
  detectDisease,
  predictYield,
  getRecommendation,
  getDemandForecast,
  analyzeReview
} from '../controllers/mlController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/price', protect, predictPrice);
router.post('/disease', protect, detectDisease);
router.post('/yield', protect, predictYield);
router.get('/recommendation', protect, getRecommendation);
router.get('/demand', protect, getDemandForecast);
router.post('/review', protect, analyzeReview);

export default router;
