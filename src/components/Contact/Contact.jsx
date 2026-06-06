import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>

        <div className="contact-container glass-panel">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Ready to unlock your ultimate potential? Reach out to us today and let's start building your intellectual paradise.</p>

            <div className="info-items">
              <div className="info-item">
                <Mail className="info-icon" />
                <span>smtjp@intellectualparadiseservices.com</span>
              </div>
              <div className="info-item">
                <Phone className="info-icon" />
                <span>+91 9964555738</span>
              </div>
              <div className="info-item">
                <MapPin className="info-icon" />
                <span>Global Digital Headquarters</span>
              </div>
            </div>

            <div className="contact-glow"></div>
          </div>

          <div className="contact-form">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="John Doe" className="form-control" />
              </div>
              <div className="form-group">
                <label>Email ID</label>
                <input type="email" placeholder="john@example.com" className="form-control" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="How can we help you?" className="form-control"></textarea>
              </div>
              <button type="submit" className="btn-primary form-submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
