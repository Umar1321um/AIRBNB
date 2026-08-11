# StayHub — Airbnb Clone (MERN Stack)

A student project inspired by Airbnb, built with **MongoDB, Express.js, React.js, and Node.js**.

## Features
- Airbnb-style pill search bar (Where / Check-in / Check-out / Who)
- Working category tabs — **All / Homes / Experiences / Services** — each filters real listings, not placeholders
- Hosts choose a listing type (Home, Experience, or Service) when publishing; the form adapts (e.g. no bedroom count for an Experience)
- Browse & search listings by location and guest count, with average star rating shown on each card
- "Guest favourite" badges on top-rated listings
- Wishlist: guests can save listings with the heart icon and view them on a dedicated Wishlist page
- Listing detail pages with photos, amenities, and reviews
- User registration/login (guest or host roles), JWT-based auth, passwords hashed with bcrypt
- Guests can book stays (date range for Homes, single date for Experiences/Services) and view/cancel bookings
- Hosts get a dashboard to add, edit, and delete their own listings, plus booking/revenue stats
- Guests can leave star ratings and written reviews on listings
- "Become a host" link in the navbar

## Tech stack
- **Backend:** Node.js, Express.js, MongoDB (via Mongoose), JWT auth, bcryptjs
- **Frontend:** React (Vite), React Router, Axios, Bootstrap 5 for styling

## Project structure
```
airbnb-mern/
├── backend/
│   ├── config/db.js            MongoDB connection
│   ├── models/                 Mongoose schemas: User, Listing, Booking, Review
│   ├── middleware/auth.js      JWT auth + host-only guard
│   ├── controllers/            Route logic
│   ├── routes/                 Express routers
│   ├── seed.js                 Sample data seeding script
│   ├── server.js               App entry point
│   └── .env.example            Copy to .env and fill in
└── frontend/
    ├── src/
    │   ├── api/axios.js        Axios instance (adds JWT to every request)
    │   ├── context/AuthContext.jsx
    │   ├── components/         Navbar, Footer, ListingCard, route guards
    │   ├── pages/               Home, ListingDetails, Login, Register,
    │   │                        MyBookings, HostDashboard, AddListing, EditListing
    │   └── App.jsx              Routes
    └── .env.example             Copy to .env and fill in
```

## Requirements
- **Node.js** v18+ (includes npm) — https://nodejs.org
- **MongoDB** — either:
  - Install MongoDB Community Server locally — https://www.mongodb.com/try/download/community, or
  - Use a free cloud database at MongoDB Atlas — https://www.mongodb.com/cloud/atlas (no local install needed)

## Setup & run — step by step

### 1. Extract and open in VS Code
Extract the zip and open the `airbnb-mern` folder in VS Code. Open **two terminals**
(one for backend, one for frontend) — in VS Code: Terminal → New Terminal, then click the `+` for a second one.

### 2. Start MongoDB
- **If installed locally:** it usually starts automatically as a service. If not, run `mongod` in a terminal.
- **If using Atlas:** no local step needed — just get your connection string from the Atlas dashboard (Database → Connect → "Connect your application").

### 3. Set up the backend
In **Terminal 1**:
```bash
cd backend
npm install
```
Then create your `.env` file:
```bash
cp .env.example .env
```
Open `.env` and set `MONGO_URI` (local default already works if you installed MongoDB locally):
```
MONGO_URI=mongodb://127.0.0.1:27017/airbnb_clone
JWT_SECRET=any_random_string_here
PORT=5000
```
Seed the database with sample listings and two demo accounts:
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```
You should see `Server running on port 5000` and `MongoDB connected: ...`.

### 4. Set up the frontend
In **Terminal 2**:
```bash
cd frontend
npm install
```
Create the frontend `.env` file:
```bash
cp .env.example .env
```
(The default `VITE_API_URL=http://localhost:5000/api` already matches the backend — no changes needed unless you changed the backend port.)

Start the frontend dev server:
```bash
npm run dev
```
Open the URL it prints — usually **http://localhost:5173**.

## Demo accounts
Both use the password: **password123**
- Host: `host@example.com`
- Guest: `guest@example.com`
- Guest (has left sample reviews): `reviewer@example.com`

Or click "Sign up" to create your own guest or host account.

## Quick command summary
```bash
# Terminal 1 — backend
cd backend
npm install
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET if needed
npm run seed               # loads sample data (run once)
npm run dev                 # starts on http://localhost:5000

# Terminal 2 — frontend
cd frontend
npm install
cp .env.example .env
npm run dev                 # starts on http://localhost:5173
```

## Notes for extending this project
- Listing photos are added as image URLs (e.g. from Unsplash) rather than file uploads,
  to keep the demo simple — you could add file upload support (e.g. with `multer`) if needed.
- There's no payment integration; bookings are recorded directly as "confirmed".
- Feel free to add features like wishlists/favorites, messaging between guest and host,
  or an admin panel — the schema has room to grow.
