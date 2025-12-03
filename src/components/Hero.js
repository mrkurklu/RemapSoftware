import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
      <div className="hero-container">
        <div className="hero-title-wrapper">
          <h1 className="hero-title">
            <span className="title-line">REMAP</span>
            <span className="title-line">SOFTWARE</span>
          </h1>
        </div>
        <div className="hero-subtitle-wrapper">
          <p className="hero-subtitle">YAZILIM DÜNYASINA YENİ ROTA ÇİZİYORUZ</p>
        </div>
        <div className="hero-decoration">
          <div className="decoration-line"></div>
          <div className="decoration-dot"></div>
          <div className="decoration-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


