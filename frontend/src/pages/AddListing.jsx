import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';

const PROPERTY_TYPES_BY_CATEGORY = {
  home: ['Apartment', 'Villa', 'Cottage', 'Cabin', 'Homestay', 'Penthouse', 'House'],
  experience: ['Outdoor Activity', 'Food & Drink', 'Arts & Culture', 'Sports', 'Wellness', 'Tour'],
  service: ['Catering', 'Photography', 'Cleaning', 'Personal Training', 'Massage', 'Other']
};

const CATEGORY_LABELS = {
  home: 'Home (a place to stay)',
  experience: 'Experience (an activity or tour)',
  service: 'Service (something a guest can book, like a chef or photographer)'
};

export default function AddListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    category: 'home',
    title: '',
    description: '',
    propertyType: PROPERTY_TYPES_BY_CATEGORY.home[0],
    location: '',
    pricePerNight: '',
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    amenities: '',
    imageUrl: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setForm({
      ...form,
      category,
      propertyType: PROPERTY_TYPES_BY_CATEGORY[category][0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title || !form.location || !form.pricePerNight) {
      setError('Please fill in the title, location, and a valid price.');
      return;
    }

    try {
      await api.post('/listings', {
        ...form,
        pricePerNight: Number(form.pricePerNight),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        maxGuests: Number(form.maxGuests)
      });
      navigate('/host/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  const isHome = form.category === 'home';

  return (
    <div className="container my-4">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <h4 className="fw-bold mb-4">Add a new listing</h4>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Listing type</label>
            <select name="category" className="form-select" value={form.category} onChange={handleCategoryChange}>
              {Object.keys(CATEGORY_LABELS).map((key) => (
                <option key={key} value={key}>{CATEGORY_LABELS[key]}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input type="text" name="title" className="form-control" value={form.title} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea name="description" className="form-control" rows="3" value={form.description} onChange={handleChange}></textarea>
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">{isHome ? 'Property type' : 'Category'}</label>
              <select name="propertyType" className="form-select" value={form.propertyType} onChange={handleChange}>
                {PROPERTY_TYPES_BY_CATEGORY[form.category].map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                placeholder="City, State"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Price {isHome ? '/ night' : '/ booking'} (₹)</label>
              <input
                type="number"
                name="pricePerNight"
                className="form-control"
                min="1"
                value={form.pricePerNight}
                onChange={handleChange}
                required
              />
            </div>
            {isHome && (
              <>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Bedrooms</label>
                  <input type="number" name="bedrooms" className="form-control" min="0" value={form.bedrooms} onChange={handleChange} />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Bathrooms</label>
                  <input type="number" name="bathrooms" className="form-control" min="0" value={form.bathrooms} onChange={handleChange} />
                </div>
              </>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">{isHome ? 'Max guests' : 'Max people per booking'}</label>
            <input type="number" name="maxGuests" className="form-control" min="1" value={form.maxGuests} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">{isHome ? 'Amenities (comma-separated)' : "What's included (comma-separated)"}</label>
            <input
              type="text"
              name="amenities"
              className="form-control"
              placeholder={isHome ? 'WiFi, Kitchen, Free Parking' : 'Guide included, Transport not included'}
              value={form.amenities}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input type="url" name="imageUrl" className="form-control" placeholder="https://..." value={form.imageUrl} onChange={handleChange} />
            <div className="form-text">Paste a link to a photo (e.g. from Unsplash). File upload isn't included in this demo.</div>
          </div>
          <button type="submit" className="btn btn-brand">Publish listing</button>{' '}
          <Link to="/host/dashboard" className="btn btn-outline-secondary">Cancel</Link>
        </form>
      </div>
    </div>
  );
}
