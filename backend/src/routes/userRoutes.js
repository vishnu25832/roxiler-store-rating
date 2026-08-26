import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  getStores,
  rateStore
} from '../controllers/userController.js';

const router = express.Router();

router.get(
  '/stores',
  authenticate,
  authorize('NORMAL_USER'),
  getStores
);

router.post(
  '/stores/:storeId/rating',
  authenticate,
  authorize('NORMAL_USER'),
  rateStore
);

export default router;