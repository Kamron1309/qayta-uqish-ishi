import React from 'react';
import { products } from '../../pagesProducts';
import './HeroSection.css';

const HeroSection = () => {
  const featuredProduct = products[0]; // Basil seeds

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">{featuredProduct.name}</h1>
            <p className="hero-description">{featuredProduct.description}</p>
            
            <div className="hero-pricing">
              <span className="current-price">${featuredProduct.price}</span>
              <span className="original-price">${featuredProduct.originalPrice}</span>
            </div>

            <div className="hero-features">
              {featuredProduct.features.map((feature, index) => (
                <span key={index} className="feature-tag">{feature}</span>
              ))}
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary discover-btn">Discover</button>
              <div className="cart-section">
                <button className="btn btn-secondary cart-btn">Add to cart</button>
                <div className="product-info">
                  <span className="quantity">{featuredProduct.quantity} seeds</span>
                  <span className="country">{featuredProduct.country}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-tagline">
            <p>We sell seeds that always sprout and gardening supplies which never break</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;