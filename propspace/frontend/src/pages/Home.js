import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content container">
          <span className="hero-eyebrow">Real Estate, Simplified</span>
          <h1 className="hero-headline">
            Find your next<br />perfect <em>space</em>
          </h1>
          <p className="hero-sub">
            Browse thousands of properties for rent and sale. List yours in minutes.
          </p>
          <div className="hero-cta">
            <Link to="/properties" className="btn btn-primary btn-lg">Browse Properties</Link>
            {!user && <Link to="/register" className="btn btn-secondary btn-lg">List a Property</Link>}
            {user && <Link to="/dashboard" className="btn btn-secondary btn-lg">My Dashboard</Link>}
          </div>
        </div>
        <div className="hero-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80"
            alt="Modern apartment interior"
            className="hero-img"
          />
        </div>
      </section>

      <section className="stats container">
        <div className="stat-card">
          <span className="stat-num">2,400+</span>
          <span className="stat-label">Active Listings</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">140+</span>
          <span className="stat-label">Cities Covered</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">8,700+</span>
          <span className="stat-label">Happy Tenants</span>
        </div>
      </section>

      <section className="how container">
        <h2 className="section-title">How it works</h2>
        <div className="how-grid">
          <div className="how-card">
            <div className="how-icon">🔍</div>
            <h3>Search & Filter</h3>
            <p>Browse by city, price range, and property type to find the right match.</p>
          </div>
          <div className="how-card">
            <div className="how-icon">📋</div>
            <h3>List in Minutes</h3>
            <p>Create an account and publish your property with photos and details instantly.</p>
          </div>
          <div className="how-card">
            <div className="how-icon">🔑</div>
            <h3>Connect & Close</h3>
            <p>Reach serious buyers and renters directly through your listing contact info.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
