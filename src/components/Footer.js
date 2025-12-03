import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';
import ScrollAnimation from './ScrollAnimation';

const Footer = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <ScrollAnimation animationType="fade-in-up">
        <div className="footer-container">
          <div className="footer-logo" onClick={handleLogoClick}>
            <img src="/logo.png" alt="REMAP SOFTWARE" className="footer-logo-image" />
          </div>
          <div className="footer-contact">
            <div className="footer-contact-item">remapsoftware1@gmail.com</div>
            <div className="footer-contact-item">remapsoftware</div>
            <div className="footer-contact-item">+90 541 874 10 94</div>
          </div>
        </div>
      </ScrollAnimation>
      <ScrollAnimation animationType="fade-in" delay={1}>
        <div className="footer-copyright">
          Bu Ürün Hakları Remapsoftware aittir
        </div>
      </ScrollAnimation>
    </footer>
  );
};

export default Footer;


