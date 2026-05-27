import React, { useState } from 'react';

interface AccordionItemProps {
  title: string;
  content: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, content, isActive, onClick }) => {
  return (
    <div className={`accordion-item ${isActive ? 'active' : ''}`}>
      <div className="accordion-header" onClick={onClick}>
        <h3>{title}</h3>
        <span className="accordion-icon">+</span>
      </div>
      <div className="accordion-content">
        {typeof content === 'string' ? <p>{content}</p> : content}
      </div>
    </div>
  );
};

const Accordion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = [
    {
      title: 'Misión',
      content: 'Transformar el consumo tradicional de bebidas alcohólicas en una experiencia moderna, personalizada y significativa, ofreciendo productos innovadores que se adapten a la identidad y preferencias de cada cliente.'
    },
    {
      title: 'Visión',
      content: 'Ser la propuesta líder en la industria de bebidas, redefiniendo los estándares de consumo a través del diseño, la personalización y la creación de momentos sociales memorables y únicos.'
    },
    {
      title: 'Objetivos',
      content: (
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li style={{ marginBottom: '8px' }}><strong>Calidad Superior:</strong> Garantizar que cada producto cumpla con los más altos estándares de destilación y origen.</li>
          <li style={{ marginBottom: '8px' }}><strong>Servicio Personalizado:</strong> Brindar asesoría experta a cada cliente para que encuentre la bebida perfecta para su ocasión.</li>
          <li style={{ marginBottom: '8px' }}><strong>Innovación en Mezclas:</strong> Liderar el mercado con nuevas propuestas de coctelería que sorprendan al paladar.</li>
          <li><strong>Cultura del Brindis:</strong> Promover el consumo responsable y elegante, convirtiendo cada compra en una experiencia social única.</li>
        </ul>
      )
    },
    {
      title: 'Valores',
      content: 'Calidad, innovación, responsabilidad social, personalización y excelencia en el servicio al cliente.'
    },
    {
      title: 'Retos del Mercado',
      content: (
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li style={{ marginBottom: '8px' }}><strong>Consumo tradicional:</strong> El consumo suele ser repetitivo, sin personalización ni experiencia diferencial.</li>
          <li style={{ marginBottom: '8px' }}><strong>Falta de asesoría:</strong> Muchas personas no saben qué bebida elegir para una ocasión especial.</li>
          <li style={{ marginBottom: '8px' }}><strong>Baja diferenciación:</strong> Muchas tiendas venden lo mismo sin propuesta de valor clara.</li>
          <li style={{ marginBottom: '8px' }}><strong>Calidad no garantizada:</strong> No todos los establecimientos aseguran estándares altos de origen y destilación.</li>
          <li><strong>Consumo sin responsabilidad:</strong> El consumo puede ser descontrolado o sin conciencia social.</li>
        </ul>
      )
    }
  ];

  const handleAccordionClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="nosotros" className="accordion-section">
      <div className="container">
        <h2 className="section-title">Nosotros</h2>
        <div className="accordion-container">
          {items.map((item, index) => (
            <AccordionItem
              key={index}
              title={item.title}
              content={item.content}
              isActive={activeIndex === index}
              onClick={() => handleAccordionClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accordion;
