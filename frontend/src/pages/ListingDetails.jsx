import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isHost } = useAuth();

  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const [reviewRating, setReviewRating] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const [isFavorited, setIsFavorited] = useState(false);

  const checkFavorited = async () => {
    if (!user || isHost) return;
    try {
      const { data } = await api.get('/favorites/mine');
      setIsFavorited(data.some((f) => f.listing._id === id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleFavorite = async () => {
    try {
      const { data } = await api.post('/favorites/toggle', { listingId: id });
      setIsFavorited(data.favorited);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchListing = async () => {
    try {
      const { data } = await api.get(`/listings/${id}`);
      setListing(data.listing);
      setReviews(data.reviews);
      setAvgRating(data.avgRating);
    } catch (err) {
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListing();
    checkFavorited();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user]);

  const isHomeCategory = listing?.category === 'home';

  const nights =
    checkIn && checkOut && new Date(checkOut) > new Date(checkIn)
      ? Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
      : 0;
  const totalPrice = isHomeCategory ? nights * (listing?.pricePerNight || 0) : (checkIn ? listing?.pricePerNight || 0 : 0);

  // For experiences/services we book a single day — auto-set checkOut to the next day
  const handleDateChange = (value) => {
    setCheckIn(value);
    if (!isHomeCategory && value) {
      const next = new Date(value);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingError('');
    setBookingSuccess('');
    try {
      await api.post('/bookings', { listingId: id, checkIn, checkOut, guests: Number(guests) });
      setBookingSuccess('Booking confirmed! Check "My Bookings" to view it.');
      setCheckIn('');
      setCheckOut('');
      setGuests(1);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    try {
      await api.post('/reviews', { listingId: id, rating: Number(reviewRating), comment: reviewComment });
      setReviewRating('');
      setReviewComment('');
      fetchListing();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner-border text-danger" role="status"></div>
      </div>
    );
  }

  if (!listing) return null;

  const amenities = listing.amenities || [];

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-start">
        <h3 className="fw-bold">{listing.title}</h3>
        {user && !isHost && (
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={handleToggleFavorite}>
            <i className={isFavorited ? 'bi bi-heart-fill text-brand' : 'bi bi-heart'}></i>{' '}
            {isFavorited ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
      <p className="text-muted mb-3">
        <i className="bi bi-geo-alt"></i> {listing.location}
        {avgRating && (
          <>
            {' '}
            &nbsp;·&nbsp; <i className="bi bi-star-fill text-warning"></i> {avgRating} ({reviews.length} reviews)
          </>
        )}
      </p>

      <img
        src={listing.imageUrl || 'https://placehold.co/1200x600?text=No+Image'}
        className="detail-hero-img mb-4"
        alt={listing.title}
      />

      <div className="row">
        <div className="col-lg-7">
          <h5 className="fw-semibold">Hosted by {listing.host?.name}</h5>
          <p className="text-muted mb-3">
            {listing.category === 'home'
              ? `${listing.bedrooms} bedrooms · ${listing.bathrooms} bathrooms · up to ${listing.maxGuests} guests · ${listing.propertyType}`
              : `${listing.propertyType} · up to ${listing.maxGuests} people per booking`}
          </p>
          <hr />
          <h6 className="fw-semibold">About this place</h6>
          <p style={{ whiteSpace: 'pre-line' }}>{listing.description}</p>
          <hr />
          <h6 className="fw-semibold">Amenities</h6>
          <div className="mb-4">
            {amenities.map((amenity, i) => (
              <span className="amenity-pill" key={i}>
                <i className="bi bi-check2"></i> {amenity}
              </span>
            ))}
          </div>
          <hr />

          <h6 className="fw-semibold mb-3">Reviews ({reviews.length})</h6>
          {reviews.length === 0 ? (
            <p className="text-muted">No reviews yet.</p>
          ) : (
            reviews.map((review) => (
              <div className="mb-3" key={review._id}>
                <div className="fw-semibold">
                  {review.user?.name}{' '}
                  <span className="text-warning">
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="mb-1 text-muted small">
                  {new Date(review.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </p>
                <p>{review.comment}</p>
              </div>
            ))
          )}

          {user && !isHost && (
            <>
              <hr />
              <h6 className="fw-semibold">Leave a review</h6>
              {reviewError && <div className="alert alert-danger py-2">{reviewError}</div>}
              <form onSubmit={handleReview}>
                <div className="mb-2">
                  <select
                    className="form-select w-auto d-inline-block"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(e.target.value)}
                    required
                  >
                    <option value="">Rating</option>
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Below Average</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>
                <div className="mb-2">
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Share your experience..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-outline-brand btn-sm">Submit review</button>
              </form>
            </>
          )}
        </div>

        <div className="col-lg-5">
          <div className="booking-box">
            <p className="fs-5 mb-3">
              <span className="fw-bold">₹{listing.pricePerNight.toLocaleString('en-IN')}</span>{' '}
              <span className="text-muted">{isHomeCategory ? '/ night' : '/ booking'}</span>
            </p>

            {isHost ? (
              <p className="text-muted small">Hosts cannot book listings.</p>
            ) : (
              <form onSubmit={handleBooking}>
                {bookingError && <div className="alert alert-danger py-2">{bookingError}</div>}
                {bookingSuccess && <div className="alert alert-success py-2">{bookingSuccess}</div>}
                {isHomeCategory ? (
                  <div className="row g-2 mb-2">
                    <div className="col-6">
                      <label className="form-label small">Check-in</label>
                      <input
                        type="date"
                        className="form-control"
                        min={new Date().toISOString().split('T')[0]}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small">Check-out</label>
                      <input
                        type="date"
                        className="form-control"
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mb-2">
                    <label className="form-label small">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                      value={checkIn}
                      onChange={(e) => handleDateChange(e.target.value)}
                      required
                    />
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label small">{isHomeCategory ? 'Guests' : 'People'}</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    max={listing.maxGuests}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    required
                  />
                </div>
                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>{isHomeCategory ? (nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : '-') : (checkIn || '-')}</span>
                  <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                {user ? (
                  <button type="submit" className="btn btn-brand w-100">Reserve</button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-brand w-100"
                    onClick={() => navigate('/login')}
                  >
                    Log in to book
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
