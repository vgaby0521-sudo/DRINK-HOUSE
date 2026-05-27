import React, { useEffect, useRef } from 'react';

const ProblemSection: React.FC = () => {
  const problemCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = { threshold: 0.2 };
    const sectionObserverOptions = { threshold: 0.15 };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    problemCardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.style.transition = 'all 1s ease';
          target.style.opacity = '1';
          target.style.transform = 'translateY(0)';
        }
      });
    }, sectionObserverOptions);

    sectionsRef.current.forEach(section => {
      if (section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(40px)';
        sectionObserver.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const problems = [
    {
      title: '1 Consumo tradicional y poco innovador',
      problem: 'El consumo de bebidas alcohólicas suele ser repetitivo, sin personalización ni experiencia diferencial.',
      solution: 'Ofrecer mezclas innovadoras y experiencias modernas que transformen la forma de consumir bebidas.'
    },
    {
      title: '2 Falta de asesoría personalizada',
      problem: 'Muchas personas no saben qué bebida elegir para una ocasión especial.',
      solution: 'Brindar asesoría experta y recomendaciones personalizadas según gustos y eventos.'
    },
    {
      title: '3 Baja diferenciación en el mercado',
      problem: 'Muchas tiendas venden lo mismo sin propuesta de valor clara.',
      solution: 'Diferenciarse a través del diseño, la experiencia de compra y la cultura del brindis.'
    },
    {
      title: '4 Falta de calidad garantizada',
      problem: 'No todos los establecimientos aseguran estándares altos de origen y destilación.',
      solution: 'Garantizar productos de calidad superior cuidadosamente seleccionados.'
    },
    {
      title: '5 Consumo sin enfoque responsable',
      problem: 'El consumo puede ser descontrolado o sin conciencia social.',
      solution: 'Promover una cultura de brindis responsable, elegante y significativa.'
    }
  ];

  return (
    <section id="problematica" className="problem-section" ref={el => sectionsRef.current[0] = el}>
      <div className="container">
        <h2 className="section-title">Retos del Mercado</h2>
        <div className="problem-grid">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="problem-card"
              ref={el => problemCardsRef.current[index] = el}
            >
              <h3>{problem.title}</h3>
              <p className="problem-text">{problem.problem}</p>
              <p className="solution-text">{problem.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
