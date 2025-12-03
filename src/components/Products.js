import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Products.css';
import ScrollAnimation from './ScrollAnimation';

const Products = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      title: 'Ürün 1',
      description: 'Bu ürün hakkında kısa açıklama. Yazılım çözümleriniz için ideal.',
      icon: '🚀'
    },
    {
      id: 2,
      title: 'Ürün 2',
      description: 'Bu ürün hakkında kısa açıklama. Modern teknolojilerle geliştirildi.',
      icon: '💼'
    },
    {
      id: 3,
      title: 'Ürün 3',
      description: 'Bu ürün hakkında kısa açıklama. İş süreçlerinizi optimize eder.',
      icon: '⚡'
    },
    {
      id: 4,
      title: 'Ürün 4',
      description: 'Bu ürün hakkında kısa açıklama. Güvenli ve ölçeklenebilir çözüm.',
      icon: '🔒'
    }
  ];

  const handleProductClick = (productId) => {
    navigate(`/urun/${productId}`);
  };

  return (
    <section id="products" className="products-section">
      <div className="products-container">
        <ScrollAnimation animationType="fade-in-up">
          <div className="products-header">
            <div className="header-line"></div>
            <button className="section-title-button">ÜRÜNLERİMİZ</button>
            <div className="header-line"></div>
          </div>
        </ScrollAnimation>
        <div className="products-grid">
          {products.map((product, index) => (
            <ScrollAnimation key={product.id} animationType="fade-in-up" delay={index + 1}>
              <div className="product-card">
                <div className="product-number">0{product.id}</div>
                <h3 className="product-title">{product.title}</h3>
                <div className="product-divider"></div>
                <p className="product-description">{product.description}</p>
                <button 
                  className="product-detail-btn"
                  onClick={() => handleProductClick(product.id)}
                >
                  <span>Detaylı Bilgi</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

