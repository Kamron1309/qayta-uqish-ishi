import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-links">
            <Link to="/products" className="footer-link">ALL PRODUCTS</Link>
            <Link to="/about" className="footer-link">ABOUT SEEDRA</Link>
            <Link to="/blog" className="footer-link">OUR BLOG</Link>
            <Link to="/teams" className="footer-link">TEAMS</Link>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-logo">SEEDRA</div>
            
            <div className="footer-legal">
              <Link to="/terms" className="legal-link">Terms & Conditions</Link>
              <Link to="/privacy" className="legal-link">Privacy Policy</Link>
            </div>
            
            <div className="footer-copyright">
              <p>&copy; 2024 SEEDRA. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;