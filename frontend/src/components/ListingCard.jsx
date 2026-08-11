import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ListingCard({ listing, isFavorited, onToggleFavorite }) {
  const { user, isHost } = useAuth();

  const handleHeartClick = (e) => {
    e.preventDefault(); // don't navigate to the listing when the heart is clicked
    e.stopPropagation();
    if (onToggleFavorite) onToggleFavorite(listing._id);
  };

  return (
    <div className="col-sm-6 col-lg-4">
      <Link to={`/listings/${listing._id}`} className="text-decoration-none text-dark">
        <div className="card listing-card shadow-sm position-relative">
          <div className="position-relative">
            <img
              src={listing.imageUrl || 'https://placehold.co/800x600?text=No+Image'}
              alt={listing.title}
            />
            {listing.isGuestFavourite && (
              <span className="badge bg-white text-dark guest-fav-badge">Guest favourite</span>
            )}
            {user && !isHost && (
              <button
                type="button"
                className="heart-btn"
                onClick={handleHeartClick}
                aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <i className={isFavorited ? 'bi bi-heart-fill text-brand' : 'bi bi-heart text-white'}></i>
              </button>
            )}
          </div>
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <h6 className="mb-1">{listing.title}</h6>
              {listing.avgRating && (
                <span className="rating-badge text-nowrap">
                  <i className="bi bi-star-fill text-warning"></i> {listing.avgRating}
                </span>
              )}
            </div>
            <p className="text-muted small mb-1">
              <i className="bi bi-geo-alt"></i> {listing.location}
            </p>
            <p className="text-muted small mb-2">
              {listing.propertyType}
              {listing.category === 'home' ? ` · up to ${listing.maxGuests} guests` : ` · up to ${listing.maxGuests} people`}
            </p>
            <p className="listing-price mb-0">
              ₹{listing.pricePerNight.toLocaleString('en-IN')}{' '}
              <span className="text-muted fw-normal">
                {listing.category === 'home' ? '/ night' : '/ booking'}
              </span>
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
