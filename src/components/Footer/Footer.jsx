import React from 'react';
import './Footer.css';
import Logo from '../Logo/Logo';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Logo width="40" className="footer-logo-img" />
            <span className="logo-text">Intellectual <span className="text-gradient">Paradise</span></span>
          </div>
          <p className="footer-desc">
            Pioneering the future of human resources, dynamic talent acquisition, and transformative corporate training.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Connect</h4>
          <p>Email: <a href="mailto:smtjp@intellectualparadiseservices.com">smtjp@intellectualparadiseservices.com</a></p>
          <p>Phone: +91 9964555738</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Intellectual Paradise Service. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
