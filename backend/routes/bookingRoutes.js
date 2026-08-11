import express from 'express';
import {
  createBooking,
  getMyBookings,
  cancelBooking,
  getHostStats
} from '../controllers/bookingController.js';
import { protect, hostOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/mine', protect, getMyBookings);
router.get('/host-stats', protect, hostOnly, getHostStats);
router.put('/:id/cancel', protect, cancelBooking);

export default router;
