import React from 'react';

const ObjectivesSection: React.FC = () => {
  const objectives = [
    {
      number: '01',
      title: 'Calidad Superior',
      description: 'Garantizar que cada producto en nuestro catálogo cumpla con los más altos estándares de destilación y origen.'
    },
    {
      number: '02',
      title: 'Servicio Personalizado',
      description: 'Brindar una asesoría experta a cada cliente para que encuentre la bebida perfecta para su ocasión especial.'
    },
    {
      number: '03',
      title: 'Innovación en Mezclas',
      description: 'Liderar el mercado con nuevas propuestas de coctelería y combinaciones que sorprendan al paladar.'
    },
    {
      number: '04',
      title: 'Cultura del Brindis',
      description: 'Promover el consumo responsable y elegante, convirtiendo cada compra en una experiencia social única.'
    }
  ];

  return (
    <section id="objetivos" className="objectives-section">
      <div className="container">
        <h2 className="section-title">Nuestros Objetivos</h2>
        <div className="objectives-grid">
          {objectives.map((obj, index) => (
            <div key={index} className="objective-card">
              <span className="obj-number">{obj.number}</span>
              <h3>{obj.title}</h3>
              <p>{obj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectivesSection;
