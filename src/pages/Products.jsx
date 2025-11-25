import React from 'react';
import { products } from '.././pagesProducts';
import './Pages.css';

const Products = () => {
  return (
    <div className="page products-page">
      <div className="container">
        <h1 className="page-title">All Products</h1>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-badge">
                {product.year && <span className="year">{product.year}</span>}
                <span className="country">{product.country}</span>
              </div>
              <div className="product-image">
                <div className="image-placeholder">
                  <span>{product.name.split(' ')[1]}</span>
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-features">
                  {product.features.map((feature, index) => (
                    <span key={index} className="feature">{feature}</span>
                  ))}
                </div>
                <div className="product-price">${product.price}</div>
                <button className="btn btn-primary add-to-cart-btn">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;