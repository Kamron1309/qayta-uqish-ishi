import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../pagesBlogPosts';
import './BlogSection.css';

const BlogSection = () => {
  const featuredPosts = blogPosts.slice(0, 4);

  return (
    <section className="blog-section section">
      <div className="container">
        <h2 className="section-title">Our Blog</h2>
        <div className="blog-grid">
          {featuredPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-date">{post.date}</div>
              <h3 className="blog-title">{post.title}</h3>
              {post.excerpt && (
                <p className="blog-excerpt">{post.excerpt}</p>
              )}
              <button className="read-btn">Read</button>
            </article>
          ))}
        </div>
        <div className="blog-cta">
          <Link to="/blog" className="btn btn-primary blog-link">
            Go to our blog
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;