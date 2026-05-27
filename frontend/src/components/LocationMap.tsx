import React from 'react';

const LocationMap: React.FC = () => {
  return (
    <section id="ubicacion" className="map-section">
      <div className="container">
        <h2 className="section-title">Nuestra Ubicación</h2>
        <div className="map-content">
          <div className="map-info">
            <h3>DRINK HOUSE</h3>
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <strong>Dirección:</strong>
                <p>Centro Comercial Gran Estación, Local 123, Bogotá, Colombia</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <div>
                <strong>Horarios de Atención:</strong>
                <p>Lunes a Viernes: 10:00 AM - 9:00 PM</p>
                <p>Sábados: 10:00 AM - 10:00 PM</p>
                <p>Domingos y Festivos: 11:00 AM - 8:00 PM</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-phone"></i>
              <div>
                <strong>Teléfono:</strong>
                <p>+57 1 123 4567</p>
              </div>
            </div>
          </div>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.8207635324246!2d-74.09310628564855!3d4.640660743746532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a0138d7b589%3A0x7d423b1a5e47672c!2sCentro%20Comercial%20Gran%20Estaci%C3%B3n!5e0!3m2!1ses!2sco!4v1650000000000!5m2!1ses!2sco"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
