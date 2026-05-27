import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo-area">
            <img src="/botellita.png" alt="Drink House Logo" className="footer-logo-img" />
            <h3 className="footer-logo">DRINK HOUSE</h3>
          </div>
          <p className="footer-tagline">Evolución en cada gota.</p>
          <div className="footer-social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
        </div>
        <p>&copy; 2026 DRINK HOUSE. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
