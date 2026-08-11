import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-light border-top mt-5 py-4">
      <div className="container text-center text-muted small">
        <p className="mb-1">StayHub &copy; {new Date().getFullYear()} — A student project inspired by Airbnb.</p>
        <p className="mb-0">Built with the MERN stack: MongoDB, Express, React &amp; Node.js.</p>
      </div>
    </footer>
  );
}
