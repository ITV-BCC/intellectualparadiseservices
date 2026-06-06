import React from 'react';
import { ArrowRight, Globe, Users, Target } from 'lucide-react';
import './Hero.css';
import heroBg from '../../assets/hero-bg.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-pattern"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span> Leading HR & Placement Services
          </div>
          <h1 className="hero-title">
            Unlock Your Organization's <br />
            <span className="text-gradient">True Potential</span>
          </h1>
          <p className="hero-description">
            Intellectual Paradise Services bridges the gap between top-tier talent and innovative companies. We provide comprehensive HR services, advanced training, and expert placement solutions.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn-primary hero-btn">
              Explore Services <ArrowRight size={20} className="btn-icon" />
            </a>
            <a href="#contact" className="btn-secondary hero-btn">
              Partner With Us
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <Users className="stat-icon" />
              <div>
                <h4>10k+</h4>
                <p>Placements</p>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Target className="stat-icon" />
              <div>
                <h4>98%</h4>
                <p>Success Rate</p>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Globe className="stat-icon" />
              <div>
                <h4>50+</h4>
                <p>Global Partners</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img src={heroBg} alt="Abstract 3D Network" className="hero-main-image" />
            <div className="hero-image-overlay"></div>
            
            <div className="beautiful-glass-card card-1">
              <div className="glass-icon setup-icon">⚡</div>
              <div className="glass-info">
                <strong>Fast Recruitment</strong>
                <span>Average 5 days</span>
              </div>
            </div>

            <div className="beautiful-glass-card card-2">
              <div className="glass-icon training-icon">🚀</div>
              <div className="glass-info">
                <strong>Expert Training</strong>
                <span>Industry ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
