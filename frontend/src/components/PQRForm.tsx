import React, { useState } from 'react';

const PQRForm: React.FC = () => {
  const [tipo, setTipo] = useState('');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [exito, setExito] = useState(false);
  const [errores, setErrores] = useState<Record<string, string>>({});

  const validarEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarCelular = (celular: string) => {
    const regex = /^3\d{9}$/;
    return regex.test(celular);
  };

  const validarFormulario = () => {
    const nuevosErrores: Record<string, string> = {};

    if (!tipo) {
      nuevosErrores.tipo = 'Debe seleccionar un tipo';
    }

    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }

    if (!email) {
      nuevosErrores.email = 'El email es obligatorio';
    } else if (!validarEmail(email)) {
      nuevosErrores.email = 'El email no es válido';
    }

    if (!celular) {
      nuevosErrores.celular = 'El celular es obligatorio';
    } else if (!validarCelular(celular)) {
      nuevosErrores.celular = 'El celular debe ser de 10 dígitos y empezar por 3';
    }

    if (!mensaje.trim()) {
      nuevosErrores.mensaje = 'El mensaje es obligatorio';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/pqr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tipo, nombre, email, celular, mensaje }),
      });

      if (response.ok) {
        setExito(true);
        setTipo('');
        setNombre('');
        setEmail('');
        setCelular('');
        setMensaje('');
        setErrores({});
        setTimeout(() => setExito(false), 3000);
      }
    } catch (error) {
      console.error('Error al enviar PQR:', error);
    }
  };

  return (
    <section id="pqr" className="pqr-section">
      <div className="container">
        <h2 className="section-title">PQR</h2>
        {exito && (
          <div className="success-message">
            ¡Tu PQR ha sido enviada exitosamente!
          </div>
        )}
        <form className="pqr-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tipo *</label>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="">Seleccione un tipo</option>
              <option value="Petición">Petición</option>
              <option value="Queja">Queja</option>
              <option value="Reclamo">Reclamo</option>
              <option value="Sugerencia">Sugerencia</option>
            </select>
            {errores.tipo && <span className="error-message">{errores.tipo}</span>}
          </div>
          <div className="form-group">
            <label>Nombre *</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            {errores.nombre && <span className="error-message">{errores.nombre}</span>}
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errores.email && <span className="error-message">{errores.email}</span>}
          </div>
          <div className="form-group">
            <label>Celular *</label>
            <input
              type="tel"
              value={celular}
              onChange={(e) => setCelular(e.target.value)}
              placeholder="3001234567"
            />
            {errores.celular && <span className="error-message">{errores.celular}</span>}
          </div>
          <div className="form-group">
            <label>Mensaje *</label>
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              rows={5}
            ></textarea>
            {errores.mensaje && <span className="error-message">{errores.mensaje}</span>}
          </div>
          <button type="submit" className="btn-primary">Enviar PQR</button>
        </form>
      </div>
    </section>
  );
};

export default PQRForm;
