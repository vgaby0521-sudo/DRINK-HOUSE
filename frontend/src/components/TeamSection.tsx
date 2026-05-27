import React from 'react';

const TeamSection: React.FC = () => {
  const team = [
    { role: 'Frontend Developer', name: 'Ana Gabriela Varón Piñeros' },
    { role: 'UI Designer', name: 'Valentina Martínez Herrera' },
    { role: 'Backend Developer', name: 'Osnaider Narváez Ariza' },
    { role: 'Full Stack Developer', name: 'Juan David Perez' },
    { role: 'Project Developer', name: 'Brandon Corredor' }
  ];

  return (
    <section id="equipo" className="team-section container">
      <h2 className="section-title">Integrantes</h2>
      <div className="team-grid">
        {team.map((member, index) => (
          <div key={index} className="member-card">
            <span className="member-role">{member.role}</span>
            <h3>{member.name}</h3>
            <div className="member-divider"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
