import React, { useState } from 'react';
import './Contact.css';
import ScrollAnimation from './ScrollAnimation';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Form submitted:', formData);
    alert('Mesajınız gönderildi!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <ScrollAnimation animationType="fade-in-up">
          <button className="section-title-button">İLETİŞİM</button>
        </ScrollAnimation>
        <div className="contact-content">
          <ScrollAnimation animationType="slide-in-left" delay={1}>
            <div className="contact-channels">
              <h3 className="channels-title">İletişim Kanalları</h3>
              <div className="channels-divider"></div>
              <div className="channel-item">
                <div className="channel-icon whatsapp">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </div>
                <span className="channel-text">+90 541 874 10 94</span>
              </div>
              <div className="channel-divider"></div>
              <a 
                href="mailto:remapsoftware1@gmail.com" 
                className="channel-item channel-link"
              >
                <div className="channel-icon email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <span className="channel-text">remapsoftware1@gmail.com</span>
              </a>
              <div className="channel-divider"></div>
              <a 
                href="https://instagram.com/remapsoftware" 
                target="_blank" 
                rel="noopener noreferrer"
                className="channel-item channel-link"
              >
                <div className="channel-icon instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </div>
                <span className="channel-text">remapsoftware</span>
              </a>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animationType="slide-in-right" delay={2}>
            <div className="contact-form-container">
              <h3 className="form-title">İLETİŞİM FORMU</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="İSİM"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="EMAIL"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
                <textarea
                  name="message"
                  placeholder="BİZE SÖYLEMEK İSTEDİKLERİNİZ"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows="5"
                  required
                />
                <button type="submit" className="submit-button">
                  SUBMIT
                </button>
                <p className="form-disclaimer">
                  ADINIZI PAYLAŞMAYACAĞIZ. ŞİFRELERİNİZİ ASLA GÖNDERMEYİN.
                </p>
              </form>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default Contact;


