import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Listing from './models/Listing.js';
import Booking from './models/Booking.js';
import Review from './models/Review.js';

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Listing.deleteMany();
    await Booking.deleteMany();
    await Review.deleteMany();

    // Create demo users (password gets hashed automatically by the User model)
    const host = await User.create({
      name: 'Ananya Rao',
      email: 'host@example.com',
      password: 'password123',
      role: 'host'
    });

    await User.create({
      name: 'Rahul Sharma',
      email: 'guest@example.com',
      password: 'password123',
      role: 'guest'
    });

    const guest = await User.create({
      name: 'Priya Nair',
      email: 'reviewer@example.com',
      password: 'password123',
      role: 'guest'
    });

    // Create sample listings
    const createdListings = await Listing.insertMany([
      {
        host: host._id,
        title: 'Cozy Lake View Cottage',
        description: 'A peaceful cottage overlooking the lake, perfect for a relaxing weekend getaway with family or friends.',
        propertyType: 'Cottage',
        location: 'Chintamani, Karnataka',
        pricePerNight: 2500,
        bedrooms: 2,
        bathrooms: 1,
        maxGuests: 4,
        amenities: ['WiFi', 'Kitchen', 'Free Parking', 'Lake View'],
        imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
        isGuestFavourite: true
      },
      {
        host: host._id,
        title: 'Modern City Apartment',
        description: 'Stylish 2BHK apartment in the heart of the city, close to shopping and dining.',
        propertyType: 'Apartment',
        location: 'Bengaluru, Karnataka',
        pricePerNight: 3200,
        bedrooms: 2,
        bathrooms: 2,
        maxGuests: 4,
        amenities: ['WiFi', 'AC', 'Kitchen', 'Washing Machine', 'Elevator'],
        imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
      },
      {
        host: host._id,
        title: 'Beachside Villa',
        description: 'Spacious villa just a 5 minute walk from the beach, with a private pool and garden.',
        propertyType: 'Villa',
        location: 'Goa',
        pricePerNight: 8500,
        bedrooms: 4,
        bathrooms: 3,
        maxGuests: 8,
        amenities: ['WiFi', 'Pool', 'Free Parking', 'Beach Access', 'AC'],
        imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
        isGuestFavourite: true
      },
      {
        host: host._id,
        title: 'Mountain View Cabin',
        description: 'A rustic wooden cabin surrounded by pine forests, great for trekking and nature lovers.',
        propertyType: 'Cabin',
        location: 'Coorg, Karnataka',
        pricePerNight: 4000,
        bedrooms: 3,
        bathrooms: 2,
        maxGuests: 6,
        amenities: ['WiFi', 'Fireplace', 'Free Parking', 'Mountain View'],
        imageUrl: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800'
      },
      {
        host: host._id,
        title: 'Heritage Homestay',
        description: 'Traditional heritage home with authentic home-cooked meals and warm hospitality.',
        propertyType: 'Homestay',
        location: 'Mysuru, Karnataka',
        pricePerNight: 1800,
        bedrooms: 1,
        bathrooms: 1,
        maxGuests: 3,
        amenities: ['WiFi', 'Home Cooked Meals', 'Free Parking'],
        imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800'
      },
      {
        host: host._id,
        category: 'home',
        title: 'Luxury Penthouse',
        description: 'Top floor penthouse with panoramic city views, private terrace, and premium furnishings.',
        propertyType: 'Penthouse',
        location: 'Bengaluru, Karnataka',
        pricePerNight: 12000,
        bedrooms: 3,
        bathrooms: 3,
        maxGuests: 6,
        amenities: ['WiFi', 'AC', 'Pool', 'Gym', 'Terrace', 'Elevator'],
        imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
      },
      {
        host: host._id,
        category: 'experience',
        title: 'Coorg Coffee Plantation Trek',
        description: 'A half-day guided walk through working coffee estates, with tastings and a chat with the plantation owner about how coffee is grown and processed.',
        propertyType: 'Outdoor Activity',
        location: 'Coorg, Karnataka',
        pricePerNight: 1200,
        bedrooms: 0,
        bathrooms: 0,
        maxGuests: 8,
        amenities: ['Guide included', 'Tastings included', 'Transport not included'],
        imageUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800'
      },
      {
        host: host._id,
        category: 'experience',
        title: 'Bengaluru Street Food Walk',
        description: 'Explore the best street food stalls in the old city with a local foodie guide — from dosas to filter coffee to local sweets.',
        propertyType: 'Food & Drink',
        location: 'Bengaluru, Karnataka',
        pricePerNight: 900,
        bedrooms: 0,
        bathrooms: 0,
        maxGuests: 6,
        amenities: ['Guide included', 'Food tastings included'],
        imageUrl: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=800'
      },
      {
        host: host._id,
        category: 'service',
        title: 'In-Home Multi-Course Chef Experience',
        description: 'A professional chef comes to your stay and prepares a multi-course South Indian meal for you and your group.',
        propertyType: 'Catering',
        location: 'Bengaluru, Karnataka',
        pricePerNight: 3500,
        bedrooms: 0,
        bathrooms: 0,
        maxGuests: 10,
        amenities: ['Ingredients included', 'Cleanup included'],
        imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800'
      },
      {
        host: host._id,
        category: 'service',
        title: 'Professional Vacation Photography',
        description: 'A local photographer joins you for an hour at your destination to capture professional-quality vacation photos.',
        propertyType: 'Photography',
        location: 'Goa',
        pricePerNight: 2500,
        bedrooms: 0,
        bathrooms: 0,
        maxGuests: 6,
        amenities: ['Edited digital photos included'],
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800'
      }
    ]);

    // Create sample reviews so ratings appear on listing cards
    await Review.insertMany([
      { listing: createdListings[0]._id, user: guest._id, rating: 5, comment: 'Beautiful cottage, so peaceful by the lake!' },
      { listing: createdListings[1]._id, user: guest._id, rating: 4, comment: 'Great location, very clean apartment.' },
      { listing: createdListings[2]._id, user: guest._id, rating: 5, comment: 'Amazing villa, the pool was fantastic.' },
      { listing: createdListings[2]._id, user: guest._id, rating: 5, comment: 'Perfect for our family beach trip.' },
      { listing: createdListings[4]._id, user: guest._id, rating: 5, comment: 'Loved the home-cooked meals, felt like family.' },
      { listing: createdListings[6]._id, user: guest._id, rating: 5, comment: 'Such a fun and informative walk, highly recommend!' },
      { listing: createdListings[8]._id, user: guest._id, rating: 5, comment: 'The chef was amazing, best meal of our trip.' }
    ]);


    console.log('Sample data seeded successfully!');
    console.log('Demo login -> host@example.com / guest@example.com, password: password123');
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
