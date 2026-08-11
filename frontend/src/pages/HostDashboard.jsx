import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

export default function HostDashboard() {
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState({ totalListings: 0, totalBookings: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [listingsRes, statsRes] = await Promise.all([
        api.get('/listings/host/mine'),
        api.get('/bookings/host-stats')
      ]);
      setListings(listingsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing? This cannot be undone.')) return;
    try {
      await api.delete(`/listings/${id}`);
      fetchData();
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
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h4 className="fw-bold mb-0">Host Dashboard</h4>
        <Link to="/host/add-listing" className="btn btn-brand">
          <i className="bi bi-plus-lg"></i> Add new listing
        </Link>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="stat-card">
            <p className="text-muted small mb-1">Total Listings</p>
            <h3 className="fw-bold mb-0">{stats.totalListings}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <p className="text-muted small mb-1">Confirmed Bookings</p>
            <h3 className="fw-bold mb-0">{stats.totalBookings}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <p className="text-muted small mb-1">Total Revenue</p>
            <h3 className="fw-bold mb-0">₹{stats.revenue.toLocaleString('en-IN')}</h3>
          </div>
        </div>
      </div>

      <h5 className="fw-semibold mb-3">My Listings</h5>
      {listings.length === 0 ? (
        <p className="text-muted">You haven't added any listings yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Listing</th>
                <th>Location</th>
                <th>Price / night</th>
                <th>Guests</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => (
                <tr key={listing._id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={listing.imageUrl || 'https://placehold.co/100x100?text=No+Image'}
                        style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8 }}
                        alt={listing.title}
                      />
                      <span>{listing.title}</span>
                    </div>
                  </td>
                  <td>{listing.location}</td>
                  <td>₹{listing.pricePerNight.toLocaleString('en-IN')}</td>
                  <td>{listing.maxGuests}</td>
                  <td className="text-end">
                    <Link to={`/host/edit-listing/${listing._id}`} className="btn btn-sm btn-outline-secondary">
                      Edit
                    </Link>{' '}
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(listing._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
