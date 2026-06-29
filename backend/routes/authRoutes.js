import express from 'express';
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  getProfile,
  requestVerification,
  toggleFarmerRole,
  logoutUser
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh-token', refreshAccessToken);
router.post('/logout', logoutUser);
router.get('/profile', protect, getProfile);
router.post('/verify-farmer', protect, requestVerification);
router.post('/toggle-role', protect, toggleFarmerRole);

export default router;
