import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import HostRoute from './components/HostRoute.jsx';

import Home from './pages/Home.jsx';
import ListingDetails from './pages/ListingDetails.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import MyBookings from './pages/MyBookings.jsx';
import HostDashboard from './pages/HostDashboard.jsx';
import AddListing from './pages/AddListing.jsx';
import EditListing from './pages/EditListing.jsx';
import Wishlist from './pages/Wishlist.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings/:id" element={<ListingDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Old placeholder routes now redirect into the filterable Home page */}
        <Route path="/experiences" element={<Navigate to="/?category=experience" replace />} />
        <Route path="/services" element={<Navigate to="/?category=service" replace />} />
        <Route
          path="/wishlist"
          element={
            <PrivateRoute>
              <Wishlist />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <PrivateRoute>
              <MyBookings />
            </PrivateRoute>
          }
        />
        <Route
          path="/host/dashboard"
          element={
            <HostRoute>
              <HostDashboard />
            </HostRoute>
          }
        />
        <Route
          path="/host/add-listing"
          element={
            <HostRoute>
              <AddListing />
            </HostRoute>
          }
        />
        <Route
          path="/host/edit-listing/:id"
          element={
            <HostRoute>
              <EditListing />
            </HostRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
