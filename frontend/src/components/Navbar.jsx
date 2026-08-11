import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout, isHost } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-brand" to="/">
          <i className="bi bi-houses-fill"></i> StayHub
        </Link>

        {!isHost && (
          <Link
            className="d-none d-md-inline-block small fw-semibold text-dark text-decoration-none me-3"
            to={user ? '/register' : '/register'}
            onClick={(e) => {
              if (user) {
                e.preventDefault();
                alert('To become a host, sign up for a new host account, or ask an admin to upgrade your role.');
              }
            }}
          >
            Become a host
          </Link>
        )}
        <i className="bi bi-globe2 d-none d-md-inline-block fs-5 me-3 text-dark"></i>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            {user ? (
              <>
                {isHost ? (
                  <li className="nav-item">
                    <Link className="nav-link" to="/host/dashboard">Host Dashboard</Link>
                  </li>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/wishlist"><i className="bi bi-heart"></i> Wishlist</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/my-bookings">My Bookings</Link>
                    </li>
                  </>
                )}
                <li className="nav-item">
                  <span className="nav-link text-muted">Hi, {user.name}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-brand btn-sm" onClick={handleLogout}>Log out</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Log in</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-brand btn-sm" to="/register">Sign up</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
