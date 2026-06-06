import React from 'react';
import { Briefcase, BookOpen, UserPlus, LineChart } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <UserPlus size={32} />,
      title: 'Talent Acquisition',
      description: 'Find the perfect fit for your team. We specialize in sourcing top-tier candidates across various industries.',
      glowColor: 'var(--accent-cyan)'
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Corporate Training',
      description: 'Empower your workforce with advanced training programs designed to boost productivity and skillsets.',
      glowColor: 'var(--accent-purple)'
    },
    {
      icon: <Briefcase size={32} />,
      title: 'HR Consulting',
      description: 'Expert guidance on HR policies, compliance, and organizational restructuring to optimize your business.',
      glowColor: '#ff007f'
    },
    {
      icon: <LineChart size={32} />,
      title: 'Performance Management',
      description: 'Implement robust frameworks to track, evaluate, and enhance employee performance effectively.',
      glowColor: '#ffbd00'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">Our <span className="text-gradient">Services</span></h2>
        <p className="services-subtitle">Comprehensive solutions tailored to elevate your business operations and human capital.</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass-panel" style={{ '--glow': service.glowColor }}>
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <div className="service-hover-bar"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
