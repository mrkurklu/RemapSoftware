import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = {
    1: {
      title: 'Ürün 1',
      description: 'Bu ürün hakkında detaylı açıklama. Yazılım çözümleriniz için ideal bir seçenek.',
      longDescription: 'Bu ürün, modern yazılım geliştirme süreçlerinizi optimize etmek için tasarlanmıştır. Kullanıcı dostu arayüzü ve güçlü özellikleri ile işletmenizin dijital dönüşümüne katkı sağlar.',
      features: [
        'Özellik 1: Hızlı ve güvenilir performans',
        'Özellik 2: Ölçeklenebilir altyapı',
        'Özellik 3: 7/24 teknik destek',
        'Özellik 4: Kolay entegrasyon'
      ],
      icon: '🚀'
    },
    2: {
      title: 'Ürün 2',
      description: 'Bu ürün hakkında detaylı açıklama. Modern teknolojilerle geliştirildi.',
      longDescription: 'Bu ürün, en son teknolojiler kullanılarak geliştirilmiştir. İş süreçlerinizi dijitalleştirerek verimliliğinizi artırır.',
      features: [
        'Özellik 1: Bulut tabanlı çözüm',
        'Özellik 2: Mobil uyumlu',
        'Özellik 3: Güvenli veri saklama',
        'Özellik 4: Raporlama ve analiz'
      ],
      icon: '💼'
    },
    3: {
      title: 'Ürün 3',
      description: 'Bu ürün hakkında detaylı açıklama. İş süreçlerinizi optimize eder.',
      longDescription: 'Bu ürün, iş süreçlerinizi otomatikleştirerek zaman ve maliyet tasarrufu sağlar. Kullanıcı dostu arayüzü ile kolay kullanım sunar.',
      features: [
        'Özellik 1: Otomatik süreç yönetimi',
        'Özellik 2: Gerçek zamanlı takip',
        'Özellik 3: Özelleştirilebilir iş akışları',
        'Özellik 4: API entegrasyonu'
      ],
      icon: '⚡'
    },
    4: {
      title: 'Ürün 4',
      description: 'Bu ürün hakkında detaylı açıklama. Güvenli ve ölçeklenebilir çözüm.',
      longDescription: 'Bu ürün, en yüksek güvenlik standartlarına uygun olarak geliştirilmiştir. Verilerinizin güvenliği bizim önceliğimizdir.',
      features: [
        'Özellik 1: End-to-end şifreleme',
        'Özellik 2: Çok faktörlü kimlik doğrulama',
        'Özellik 3: Düzenli güvenlik güncellemeleri',
        'Özellik 4: Uyumluluk sertifikaları'
      ],
      icon: '🔒'
    }
  };

  const product = products[id];

  if (!product) {
    return (
      <div className="product-detail">
        <div className="product-detail-container">
          <h2>Ürün bulunamadı</h2>
          <button onClick={() => navigate('/')}>Ana Sayfaya Dön</button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Geri Dön
        </button>
        <div className="product-detail-header">
          <div className="product-detail-icon">{product.icon}</div>
          <h1>{product.title}</h1>
        </div>
        <div className="product-detail-content">
          <p className="product-detail-description">{product.longDescription}</p>
          <div className="product-features">
            <h2>Özellikler</h2>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="product-detail-actions">
            <button className="contact-button" onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              navigate('/');
            }}>
              İletişime Geç
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

