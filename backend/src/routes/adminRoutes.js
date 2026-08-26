import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

import {
  getDashboardStats,
  getUsers,
  createUser
} from '../controllers/adminController.js';

import {
  createStore,
  getStores
} from '../controllers/storeController.js';

const router = express.Router();

router.get(
  '/dashboard',
  authenticate,
  authorize('ADMIN'),
  getDashboardStats
);

router.get(
  '/users',
  authenticate,
  authorize('ADMIN'),
  getUsers
);

router.post(
  '/users',
  authenticate,
  authorize('ADMIN'),
  createUser
);

router.post(
  '/stores',
  authenticate,
  authorize('ADMIN'),
  createStore
);

router.get(
  '/stores',
  authenticate,
  authorize('ADMIN'),
  getStores
);

export default router;