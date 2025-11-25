import React from 'react';
import { blogPosts } from '.././pagesBlogPosts';
import './Pages.css';

const Blog = () => {
  return (
    <div className="page blog-page">
      <div className="container">
        <h1 className="page-title">Our Blog</h1>
        <div className="blog-posts">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-post">
              <div className="post-meta">
                <span className="post-date">{post.date}</span>
                <span className="post-category">{post.category}</span>
                <span className="post-read-time">{post.readTime}</span>
              </div>
              <h2 className="post-title">{post.title}</h2>
              {post.excerpt && (
                <p className="post-excerpt">{post.excerpt}</p>
              )}
              <button className="btn btn-primary read-more-btn">
                Read More
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;