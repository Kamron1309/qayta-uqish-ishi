import React from 'react';
import { TestimonialsSection } from "../../data/Testimonials";
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section section">
      <div className="container">
        <h2 className="section-title">What our clients say</h2>
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="client-info">
                  <h3 className="client-name">{testimonial.name}</h3>
                  <span className="testimonial-date">{testimonial.date}</span>
                </div>
                <div className="rating">
                  {'★'.repeat(testimonial.rating)}
                </div>
              </div>
              <div className="testimonial-content">
                <p>{testimonial.text}</p>
              </div>
              <div className="client-location">
                {testimonial.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;