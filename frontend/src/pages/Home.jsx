import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios.js';
import ListingCard from '../components/ListingCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const CATEGORIES = [
  { key: '', label: 'All', icon: '🌐' },
  { key: 'home', label: 'Homes', icon: '🏡' },
  { key: 'experience', label: 'Experiences', icon: '🎈' },
  { key: 'service', label: 'Services', icon: '🛎️' }
];

const CATEGORY_TITLES = {
  '': 'Popular stays',
  home: 'Homes',
  experience: 'Experiences',
  service: 'Services'
};

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, isHost } = useAuth();

  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '');
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '');
  const [guests, setGuests] = useState(searchParams.get('guests') || '');

  const [favoriteIds, setFavoriteIds] = useState([]);

  const activeCategory = searchParams.get('category') || '';
  const hasFilters = searchParams.get('location') || searchParams.get('guests');

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchParams.get('location')) params.location = searchParams.get('location');
      if (searchParams.get('guests')) params.guests = searchParams.get('guests');
      if (searchParams.get('category')) params.category = searchParams.get('category');

      const { data } = await api.get('/listings', { params });
      setListings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    if (!user || isHost) {
      setFavoriteIds([]);
      return;
    }
    try {
      const { data } = await api.get('/favorites/mine');
      setFavoriteIds(data.map((f) => f.listing._id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    fetchFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleCategoryClick = (categoryKey) => {
    const params = new URLSearchParams(searchParams);
    if (categoryKey) {
      params.set('category', categoryKey);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (location) params.set('location', location); else params.delete('location');
    if (checkIn) params.set('checkIn', checkIn); else params.delete('checkIn');
    if (checkOut) params.set('checkOut', checkOut); else params.delete('checkOut');
    if (guests) params.set('guests', guests); else params.delete('guests');
    setSearchParams(params);
  };

  const handleToggleFavorite = async (listingId) => {
    try {
      const { data } = await api.post('/favorites/toggle', { listingId });
      if (data.favorited) {
        setFavoriteIds((prev) => [...prev, listingId]);
      } else {
        setFavoriteIds((prev) => prev.filter((id) => id !== listingId));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="border-bottom bg-white">
        <div className="container">
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.key || 'all'}
                className={`category-tab ${activeCategory === cat.key ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.key)}
              >
                <span className="cat-icon">{cat.icon}</span> {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="pill-search mt-4">
          <form onSubmit={handleSearch} className="d-flex flex-fill flex-column flex-md-row">
            <div className="pill-section">
              <label>Where</label>
              <input
                type="text"
                placeholder="Search destinations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="pill-divider"></div>
            <div className="pill-section">
              <label>Check-in</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="pill-divider"></div>
            <div className="pill-section">
              <label>Check-out</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div className="pill-divider"></div>
            <div className="pill-section">
              <label>Who</label>
              <input
                type="number"
                min="1"
                placeholder="Add guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </div>
            <button type="submit" className="pill-search-btn">
              <i className="bi bi-search"></i>
            </button>
          </form>
        </div>
      </div>

      <div className="container mt-5 mb-5">
        <h4 className="mb-4 fw-semibold">
          {hasFilters ? 'Search results' : CATEGORY_TITLES[activeCategory]}
        </h4>

        {loading ? (
          <div className="spinner-wrap">
            <div className="spinner-border text-danger" role="status"></div>
          </div>
        ) : (
          <div className="row g-4">
            {listings.length === 0 ? (
              <div className="col-12">
                <p className="text-muted">No listings matched your search. Try different filters.</p>
              </div>
            ) : (
              listings.map((listing) => (
                <ListingCard
                  key={listing._id}
                  listing={listing}
                  isFavorited={favoriteIds.includes(listing._id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}
