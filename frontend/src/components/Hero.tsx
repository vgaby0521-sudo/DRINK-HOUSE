import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>DRINK HOUSE</h1>
        <p className="hero-subtitle">Experiencia. Diseño. Identidad.</p>
        <div className="hero-cta">
          <a href="#nosotros" className="btn-primary">Descubrir más</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
