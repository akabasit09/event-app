import React from "react";
import "../styles/home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <header className="hero-section">
        <div className="overlay" />
        <div className="hero-content">
          <h1 className="hero-title">Discover Amazing Events Near You</h1>
          <p className="hero-subtitle">
            Create, explore, and buy tickets to unforgettable experiences.
          </p>
          <div className="hero-buttons">
            <Link className="btn primary" to="/create">Create Event</Link>
            <button className="btn secondary">Browse Events</button>
          </div>
        </div>
      </header>

      <section className="features-section">
        <h2>Why Choose Our Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/9043/9043056.png" alt="easy" />
            <h3>Easy Event Creation</h3>
            <p>Publish your event in minutes with our user‑friendly interface.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" alt="ticket" />
            <h3>Secure Ticketing</h3>
            <p>Sell tickets with fast payments and secure transactions.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2891/2891524.png" alt="discover" />
            <h3>Discover Events</h3>
            <p>Explore concerts, conferences, festivals and more near you.</p>
          </div>
        </div>
      </section>

      <section className="empty-events">
        <h2>No events available yet</h2>
        <p>Be the first to create an event and start selling your tickets!</p>
        <Link className="btn primary large" to="/create">Create Your First Event</Link>
      </section>
    </div>
  );
}
