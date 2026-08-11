import Favorite from '../models/Favorite.js';

// @route GET /api/favorites/mine
// Returns the list of listing IDs the logged-in user has saved, plus full listing data
export const getMyFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('listing');
    res.json(favorites.filter((f) => f.listing)); // filter out any orphaned favorites
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/favorites/toggle
// Adds the listing to favorites if not already saved, removes it if it is
export const toggleFavorite = async (req, res) => {
  try {
    const { listingId } = req.body;
    if (!listingId) {
      return res.status(400).json({ message: 'listingId is required' });
    }

    const existing = await Favorite.findOne({ user: req.user._id, listing: listingId });

    if (existing) {
      await existing.deleteOne();
      return res.json({ favorited: false });
    }

    await Favorite.create({ user: req.user._id, listing: listingId });
    res.json({ favorited: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
