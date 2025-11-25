import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section section">
      <div className="container">
        <h2 className="section-title">Seedra helps to grow fast and efficient</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              <strong>SEEDRA Spinach Seeds</strong> - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George
            </p>
            <p>
              Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.
            </p>
            <p>
              Your easy growing experience is our guarantee
            </p>
            <p>
              Spinach common culinary uses: salads, soups, smoothies, lasagne, pizza, pies, risotto, and more
            </p>
            <p>
              Proudly sourced in the USA - our garden seeds are grown, harvested, and packaged in the USA. We support local farmers and are happy to produce this American-made product
            </p>
          </div>
          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon">🌱</div>
              <h3>Non-GMO</h3>
              <p>All our seeds are natural and non-genetically modified</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⭐</div>
              <h3>High Germination</h3>
              <p>Best germination ratings guaranteed</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🇺🇸</div>
              <h3>Made in USA</h3>
              <p>Proudly sourced and packaged in the USA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;