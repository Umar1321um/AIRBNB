import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings/mine');
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      fetchBookings();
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
      <h4 className="fw-bold mb-4">My Bookings</h4>

      {bookings.length === 0 ? (
        <p className="text-muted">
          You haven't booked any stays yet. <Link to="/">Browse listings</Link>.
        </p>
      ) : (
        bookings.map((booking) => (
          <div className="card mb-3 shadow-sm" key={booking._id}>
            <div className="row g-0">
              <div className="col-md-2">
                <img
                  src={booking.listing?.imageUrl || 'https://placehold.co/300x300?text=No+Image'}
                  className="img-fluid rounded-start h-100"
                  style={{ objectFit: 'cover' }}
                  alt={booking.listing?.title}
                />
              </div>
              <div className="col-md-10">
                <div className="card-body d-flex justify-content-between align-items-center flex-wrap">
                  <div>
                    <h6 className="fw-semibold mb-1">{booking.listing?.title}</h6>
                    <p className="text-muted small mb-1">
                      <i className="bi bi-geo-alt"></i> {booking.listing?.location}
                    </p>
                    <p className="small mb-1">
                      {new Date(booking.checkIn).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      {' → '}
                      {new Date(booking.checkOut).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      {' · '}
                      {booking.guests} guests
                    </p>
                    <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' : 'bg-secondary'}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                  <div className="text-end">
                    <p className="fw-bold mb-2">₹{booking.totalPrice.toLocaleString('en-IN')}</p>
                    {booking.status === 'confirmed' && (
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleCancel(booking._id)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
