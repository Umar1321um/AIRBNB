import express from 'express';
import {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  getMyListings
} from '../controllers/listingController.js';
import { protect, hostOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getListings);
router.get('/host/mine', protect, hostOnly, getMyListings);
router.get('/:id', getListingById);
router.post('/', protect, hostOnly, createListing);
router.put('/:id', protect, hostOnly, updateListing);
router.delete('/:id', protect, hostOnly, deleteListing);

export default router;
