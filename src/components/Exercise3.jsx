import React from 'react';

// Requirement: Apply "Brand Primary" color (#6200ee) to Header and Footer using CSS variable (--primary-color).
const Header = () => (
  <header className="header">
    <h1>Assignment 3</h1>
  </header>
);

const Footer = () => (
  <footer className="footer">
    <p>Day 3</p>
  </footer>
);

const Exercise3 = () => {
  return (
    <div>
      <h2>Exercise 3: CSS Variables (Primary Color)</h2>
      <p>Requirement: Header and Footer use --primary-color defined in :root.</p>
      <div style={{ border: '1px solid #ddd', padding: '10px' }}>
        <Header />
        <div style={{ height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Page Content Area
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Exercise3;
