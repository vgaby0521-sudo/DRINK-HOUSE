import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  currentUser: any;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, currentUser, onOpenAuth, onLogout }) => {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo-area">
          <img src="./botellita.png" alt="Drink House Logo" className="logo-img" />
          <span className="logo-text">DRINK HOUSE</span>
        </div>
        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#productos">Productos</a>
          <a href="#personalizados">Personalizados</a>
          <a href="#equipo">Equipo</a>
        </nav>
        <div className="nav-right">
          <button className="cart-btn" onClick={onOpenCart}>
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <div className="auth-section">
            {currentUser ? (
              <div className="user-info">
                <span className="user-name">
                  <i className="fas fa-user-circle"></i> {currentUser.nombre}
                  {currentUser.rol && (
                    <span className={`user-role ${currentUser.rol}`}>
                      {currentUser.rol === 'admin' ? 'Admin' : currentUser.rol === 'trabajador' ? 'Trabajador' : 'Cliente'}
                    </span>
                  )}
                </span>
                <button className="logout-btn" onClick={onLogout}>
                  <i className="fas fa-sign-out-alt"></i> Salir
                </button>
              </div>
            ) : (
              <button className="login-btn" onClick={onOpenAuth}>
                <i className="fas fa-user"></i> Iniciar Sesión
              </button>
            )}
          </div>
          <div className="social-links">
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
      </div>
    </header>
  );
};

export default Navbar;
