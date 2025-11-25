import React from 'react';
import './Pages.css';

const About = () => {
  return (
    <div className="page about-page">
      <div className="container">
        <h1 className="page-title">About SEEDRA</h1>
        <div className="about-content">
          <div className="about-hero">
            <h2>Seedra helps to grow fast and efficient</h2>
          </div>
          
          <div className="about-details">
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

          <div className="mission-section">
            <h3>Our Mission</h3>
            <p>
              At SEEDRA, we believe that everyone should have access to high-quality, 
              non-GMO seeds that guarantee successful growth. Our mission is to provide 
              gardeners with the best possible growing experience through premium seeds 
              and expert guidance.
            </p>
          </div>

          <div className="values-section">
            <h3>Our Values</h3>
            <div className="values-grid">
              <div className="value-item">
                <h4>Quality</h4>
                <p>Only the freshest batches with best germination ratings</p>
              </div>
              <div className="value-item">
                <h4>Sustainability</h4>
                <p>Non-GMO, heirloom seeds that support biodiversity</p>
              </div>
              <div className="value-item">
                <h4>Expertise</h4>
                <p>Professional instructions created by gardening experts</p>
              </div>
              <div className="value-item">
                <h4>Local Support</h4>
                <p>Proudly supporting American farmers and local communities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;