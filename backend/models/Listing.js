import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
  {
    host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, enum: ['home', 'experience', 'service'], default: 'home' },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    propertyType: { type: String, default: 'Apartment' },
    location: { type: String, required: true, trim: true },
    pricePerNight: { type: Number, required: true, min: 1 },
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    maxGuests: { type: Number, default: 2 },
    amenities: [{ type: String }],
    imageUrl: { type: String, default: '' },
    isGuestFavourite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Listing', listingSchema);
