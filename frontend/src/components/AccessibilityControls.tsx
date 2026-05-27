import React, { useState, useEffect } from 'react';

const AccessibilityControls: React.FC = () => {
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isReading, setIsReading] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
    document.body.classList.toggle('high-contrast', highContrast);
    document.body.classList.toggle('dark-mode', darkMode);
  }, [fontSize, highContrast, darkMode]);

  const increaseFont = () => {
    if (fontSize < 150) setFontSize(fontSize + 10);
  };

  const decreaseFont = () => {
    if (fontSize > 70) setFontSize(fontSize - 10);
  };

  const toggleScreenReader = () => {
    if ('speechSynthesis' in window) {
      if (isReading) {
        window.speechSynthesis.cancel();
        setIsReading(false);
      } else {
        const textToRead = document.body.innerText.substring(0, 5000);
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
        setIsReading(true);
        
        utterance.onend = () => setIsReading(false);
      }
    } else {
      alert('Tu navegador no soporta lectura en voz alta.');
    }
  };

  return (
    <div className="accessibility-controls">
      <button 
        className="accessibility-btn" 
        onClick={decreaseFont} 
        title="Reducir fuente"
      >
        <i className="fas fa-search-minus"></i>
      </button>
      <button 
        className="accessibility-btn" 
        onClick={increaseFont} 
        title="Aumentar fuente"
      >
        <i className="fas fa-search-plus"></i>
      </button>
      <button 
        className="accessibility-btn" 
        onClick={() => setHighContrast(!highContrast)} 
        title={highContrast ? 'Quitar alto contraste' : 'Alto contraste'}
      >
        <i className="fas fa-adjust"></i>
      </button>
      <button 
        className="accessibility-btn" 
        onClick={() => setDarkMode(!darkMode)} 
        title={darkMode ? 'Modo claro' : 'Modo oscuro'}
      >
        <i className={darkMode ? 'fas fa-sun' : 'fas fa-moon'}></i>
      </button>
      <button 
        className={`accessibility-btn ${isReading ? 'active' : ''}`}
        onClick={toggleScreenReader} 
        title={isReading ? 'Detener lectura' : 'Lectura en voz alta'}
      >
        <i className="fas fa-volume-up"></i>
      </button>
    </div>
  );
};

export default AccessibilityControls;
