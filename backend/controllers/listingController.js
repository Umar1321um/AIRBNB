import Listing from '../models/Listing.js';
import Review from '../models/Review.js';
import Booking from '../models/Booking.js';

// @route GET /api/listings
// Supports optional query params: location, guests, maxPrice
export const getListings = async (req, res) => {
  try {
    const { location, guests, maxPrice, category } = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (guests) {
      filter.maxGuests = { $gte: Number(guests) };
    }
    if (maxPrice) {
      filter.pricePerNight = { $lte: Number(maxPrice) };
    }

    const listings = await Listing.find(filter).sort({ createdAt: -1 }).lean();

    // Attach average rating + review count to each listing (for card display)
    const listingIds = listings.map((l) => l._id);
    const ratingAgg = await Review.aggregate([
      { $match: { listing: { $in: listingIds } } },
      { $group: { _id: '$listing', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);
    const ratingMap = {};
    ratingAgg.forEach((r) => {
      ratingMap[r._id.toString()] = { avgRating: Math.round(r.avgRating * 10) / 10, reviewCount: r.count };
    });

    const listingsWithRatings = listings.map((l) => ({
      ...l,
      avgRating: ratingMap[l._id.toString()]?.avgRating || null,
      reviewCount: ratingMap[l._id.toString()]?.reviewCount || 0
    }));

    res.json(listingsWithRatings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/listings/:id
export const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('host', 'name email');
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const reviews = await Review.find({ listing: listing._id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    const avgRating =
      reviews.length > 0
        ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
        : null;

    res.json({ listing, reviews, avgRating, reviewCount: reviews.length });
  } catch (error) {
    res.status(500).json({ message: 'Listing not found' });
  }
};

// @route POST /api/listings  (host only)
export const createListing = async (req, res) => {
  try {
    const {
      title, description, propertyType, location,
      pricePerNight, bedrooms, bathrooms, maxGuests, amenities, imageUrl, category
    } = req.body;

    if (!title || !location || !pricePerNight) {
      return res.status(400).json({ message: 'Title, location, and price are required' });
    }

    const listing = await Listing.create({
      host: req.user._id,
      category: ['home', 'experience', 'service'].includes(category) ? category : 'home',
      title,
      description,
      propertyType,
      location,
      pricePerNight,
      bedrooms,
      bathrooms,
      maxGuests,
      amenities: Array.isArray(amenities)
        ? amenities
        : (amenities || '').split(',').map((a) => a.trim()).filter(Boolean),
      imageUrl
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/listings/:id  (host only, own listing)
export const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    if (listing.host.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own listings' });
    }

    const fields = [
      'title', 'description', 'propertyType', 'location',
      'pricePerNight', 'bedrooms', 'bathrooms', 'maxGuests', 'imageUrl'
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) listing[field] = req.body[field];
    });

    if (req.body.category !== undefined && ['home', 'experience', 'service'].includes(req.body.category)) {
      listing.category = req.body.category;
    }

    if (req.body.amenities !== undefined) {
      listing.amenities = Array.isArray(req.body.amenities)
        ? req.body.amenities
        : (req.body.amenities || '').split(',').map((a) => a.trim()).filter(Boolean);
    }

    await listing.save();
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route DELETE /api/listings/:id  (host only, own listing)
export const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    if (listing.host.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own listings' });
    }

    await listing.deleteOne();
    await Booking.deleteMany({ listing: listing._id });
    await Review.deleteMany({ listing: listing._id });

    res.json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/listings/host/mine  (host only)
export const getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ host: req.user._id }).sort({ createdAt: -1 });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
