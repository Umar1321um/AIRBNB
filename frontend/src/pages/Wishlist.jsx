import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import ListingCard from '../components/ListingCard.jsx';

export default function Wishlist() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/favorites/mine');
      setFavorites(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleToggleFavorite = async (listingId) => {
    try {
      await api.post('/favorites/toggle', { listingId });
      setFavorites((prev) => prev.filter((f) => f.listing._id !== listingId));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner-border text-danger" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h4 className="fw-bold mb-4">My Wishlist</h4>

      {favorites.length === 0 ? (
        <p className="text-muted">
          You haven't saved any stays yet. Tap the heart on a listing to save it here. <Link to="/">Browse listings</Link>.
        </p>
      ) : (
        <div className="row g-4">
          {favorites.map((f) => (
            <ListingCard
              key={f.listing._id}
              listing={f.listing}
              isFavorited={true}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
