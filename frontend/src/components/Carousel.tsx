import React, { useState, useEffect } from 'react';

const Carousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: '/botella-playa.jpg',
      title: 'Nuestra Selección Premium',
      description: 'Descubre nuestra exclusiva colección de bebidas seleccionadas'
    },
    {
      image: '/botella-playat.jpg',
      title: 'Experiencia Única',
      description: 'Transformamos el consumo tradicional en momentos memorables'
    },
    {
      image: '/botella-playa.jpg',
      title: 'Innovación y Calidad',
      description: 'Productos de la más alta calidad con un toque innovador'
    },
    {
      image: '/botella-playat.jpg',
      title: 'Personalización Total',
      description: 'Encuentra la bebida perfecta para cada ocasión especial'
    },
    {
      image: '/botella-playa.jpg',
      title: 'Cultura del Brindis',
      description: 'Promovemos el consumo responsable y elegante'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="carousel-section">
      <div className="container">
        <h2 className="section-title">Nuestra Galería</h2>
        <div className="carousel-container">
          <div 
            className="carousel-track" 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div 
                key={index} 
                className="carousel-slide"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="carousel-caption">
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-controls">
            {slides.map((_, index) => (
              <div 
                key={index} 
                className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
