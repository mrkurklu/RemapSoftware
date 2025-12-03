import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import ProductsDropdown from './ProductsDropdown';

const Header = () => {
  const [activeLink, setActiveLink] = useState(null);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setIsProductsOpen(false);
        setActiveLink(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkClick = (link) => {
    if (link === 'HAKKIMIZDA') {
      setActiveLink(link);
      setIsProductsOpen(false);
      document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'BAŞARILARIMIZ') {
      setActiveLink(link);
      setIsProductsOpen(false);
      document.getElementById('statistics')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'İLETİŞİM') {
      setActiveLink(link);
      setIsProductsOpen(false);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'ÜRÜNLERİMİZ') {
      setActiveLink(link);
      setIsProductsOpen(!isProductsOpen);
    }
  };

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveLink(null);
    setIsProductsOpen(false);
  };

  return (
    <>
      <header className="header" ref={headerRef}>
        <div className="header-container">
          <div className="logo" onClick={handleLogoClick}>
            <img src="/logo.png" alt="REMAP SOFTWARE" className="logo-image" />
          </div>
          <nav className="navigation">
            <button
              className={`nav-link ${activeLink === 'ÜRÜNLERİMİZ' ? 'active' : ''}`}
              onClick={() => handleLinkClick('ÜRÜNLERİMİZ')}
            >
              ÜRÜNLERİMİZ
            </button>
            <button
              className={`nav-link ${activeLink === 'HAKKIMIZDA' ? 'active' : ''}`}
              onClick={() => handleLinkClick('HAKKIMIZDA')}
            >
              HAKKIMIZDA
            </button>
            <button
              className={`nav-link ${activeLink === 'BAŞARILARIMIZ' ? 'active' : ''}`}
              onClick={() => handleLinkClick('BAŞARILARIMIZ')}
            >
              BAŞARILARIMIZ
            </button>
            <button
              className={`nav-link ${activeLink === 'İLETİŞİM' ? 'active' : ''}`}
              onClick={() => handleLinkClick('İLETİŞİM')}
            >
              İLETİŞİM
            </button>
          </nav>
        </div>
      </header>
      <ProductsDropdown isOpen={isProductsOpen} onClose={() => setIsProductsOpen(false)} ref={dropdownRef} />
    </>
  );
};

export default Header;


