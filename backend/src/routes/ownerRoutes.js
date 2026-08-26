import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getOwnerDashboard } from '../controllers/ownerController.js';

const router = express.Router();

router.get(
  '/dashboard',
  authenticate,
  authorize('STORE_OWNER'),
  getOwnerDashboard
);

export default router;