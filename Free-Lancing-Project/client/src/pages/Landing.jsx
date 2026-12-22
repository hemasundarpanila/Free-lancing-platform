import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';
import Button from '../components/ui/Button';

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if already logged in
    const userType = localStorage.getItem("usertype");
    if (userType === 'freelancer') navigate("/freelancer");
    else if (userType === 'client') navigate("/client");
    else if (userType === 'admin') navigate("/admin");
  }, [navigate]);

  return (
    <div className="landing-page">
      {/* Background Graphic Elements */}
      <div className="ambient-light" />
      <div className="grid-overlay" />

      {/* Navigation (Custom for Landing because main Navbar checks auth) */}
      <nav className="landing-nav">
        <div className="brand">Free Lancing</div>
        <Button variant="secondary" onClick={() => navigate('/authenticate')}>
          Sign In
        </Button>
      </nav>

      <main className="landing-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Empower Your <br />
            <span className="text-highlight">Creative Journey</span>
          </h1>

          <p className="hero-subtitle">
            Dive into a realm of endless possibilities. Free Lancing connects visionary
            freelancers with businesses seeking excellence in a marketplace where
            innovation meets opportunity.
          </p>

          <div className="cta-group">
            <Button variant="primary" onClick={() => navigate('/authenticate')}>
              Start Creating
            </Button>
            <Button variant="secondary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
              Explore More
            </Button>
          </div>
        </div>

        {/* Visual Element / 3D suggestion */}
        <div className="hero-visual">
          <div className="visual-card-stack">
            <div className="visual-card card-1"></div>
            <div className="visual-card card-2"></div>
            <div className="visual-card card-3"></div>
          </div>
        </div>
      </main>

      <section id="about" className="features-section">
        <div className="section-header">
          <h2>Redefining Work</h2>
          <p>A curated experience for the modern professional.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Curated Talent</h3>
            <p>Access a network of top-tier professionals ready to elevate your projects.</p>
          </div>
          <div className="feature-card">
            <h3>Seamless Flow</h3>
            <p>Experience a frictionless workflow from proposal to final payment.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Future</h3>
            <p>State-of-the-art security ensuring your intellectual property remains yours.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <p>&copy; 2026 Freelance. Crafted for Builders.</p>
      </footer>
    </div>
  );
};

export default Landing;