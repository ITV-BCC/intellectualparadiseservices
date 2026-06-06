import React from 'react';
import './About.css';
import { CheckCircle2 } from 'lucide-react';
import teamImg from '../../assets/about-team.png';

const About = () => {
  const points = [
    "Industry-leading HR Professionals",
    "Tailored Corporate Training",
    "Global Talent Network",
    "Continuous Support & Consultation"
  ];

  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-visual">
          <div className="about-image-wrapper">
            <img src={teamImg} alt="Corporate Team" className="about-main-image" />
            <div className="about-image-overlay"></div>
            
            <div className="premium-glass-badge badge-1">
              <h2>10+</h2>
              <p>Years Experience</p>
            </div>
            
            <div className="premium-glass-badge badge-2">
              <h2>500+</h2>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>

        <div className="about-content">
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Who We <span className="text-gradient">Are</span>
          </h2>
          <p className="about-description">
            At <strong>Intellectual Paradise Services</strong>, we believe that human capital is the most critical asset of any organization. We partner with businesses to unlock their team's full potential through precise talent acquisition, transformative training, and strategic HR consulting.
          </p>
          
          <ul className="about-points">
            {points.map((point, index) => (
              <li key={index} className="about-point">
                <CheckCircle2 className="point-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <a href="#services" className="btn-secondary mt-4">Discover More</a>
        </div>
      </div>
    </section>
  );
};

export default About;
