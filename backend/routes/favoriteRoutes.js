import express from 'express';
import { getMyFavorites, toggleFavorite } from '../controllers/favoriteController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/mine', protect, getMyFavorites);
router.post('/toggle', protect, toggleFavorite);

export default router;
