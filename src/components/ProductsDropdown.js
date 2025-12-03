import React, { forwardRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductsDropdown.css';

const ProductsDropdown = forwardRef(({ isOpen, onClose }, ref) => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      title: 'Ürün 1',
      description: 'Bu ürün hakkında kısa açıklama. Yazılım çözümleriniz için ideal.',
    },
    {
      id: 2,
      title: 'Ürün 2',
      description: 'Bu ürün hakkında kısa açıklama. Modern teknolojilerle geliştirildi.',
    },
    {
      id: 3,
      title: 'Ürün 3',
      description: 'Bu ürün hakkında kısa açıklama. İş süreçlerinizi optimize eder.',
    },
    {
      id: 4,
      title: 'Ürün 4',
      description: 'Bu ürün hakkında kısa açıklama. Güvenli ve ölçeklenebilir çözüm.',
    }
  ];

  const handleProductClick = (productId) => {
    onClose();
    navigate(`/urun/${productId}`);
  };

  if (!isOpen) return null;

  return (
    <div className="products-dropdown" ref={ref}>
      <div className="products-dropdown-container">
        <div className="products-dropdown-header">
          <h3>ÜRÜNLERİMİZ</h3>
        </div>
        <div className="products-dropdown-grid">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="product-dropdown-card"
              onClick={() => handleProductClick(product.id)}
            >
              <div className="product-dropdown-number">0{product.id}</div>
              <h4 className="product-dropdown-title">{product.title}</h4>
              <div className="product-dropdown-divider"></div>
              <p className="product-dropdown-description">{product.description}</p>
              <div className="product-dropdown-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

ProductsDropdown.displayName = 'ProductsDropdown';

export default ProductsDropdown;

