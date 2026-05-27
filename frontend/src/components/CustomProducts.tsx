import React, { useState } from 'react';

interface CustomOrderFormData {
  nombre: string;
  email: string;
  celular: string;
  tipoLicor: string;
  sabor: string;
  empaque: string;
  cantidad: number;
  mensaje: string;
}

const CustomProducts: React.FC = () => {
  const [formData, setFormData] = useState<CustomOrderFormData>({
    nombre: '',
    email: '',
    celular: '',
    tipoLicor: '',
    sabor: '',
    empaque: '',
    cantidad: 1,
    mensaje: ''
  });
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

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }

    if (!formData.email) {
      nuevosErrores.email = 'El email es obligatorio';
    } else if (!validarEmail(formData.email)) {
      nuevosErrores.email = 'El email no es válido';
    }

    if (!formData.celular) {
      nuevosErrores.celular = 'El celular es obligatorio';
    } else if (!validarCelular(formData.celular)) {
      nuevosErrores.celular = 'El celular debe ser de 10 dígitos y empezar por 3';
    }

    if (!formData.tipoLicor) {
      nuevosErrores.tipoLicor = 'Debe seleccionar un tipo de licor';
    }

    if (!formData.empaque) {
      nuevosErrores.empaque = 'Debe seleccionar un tipo de empaque';
    }

    if (formData.cantidad < 1) {
      nuevosErrores.cantidad = 'La cantidad mínima es 1';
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
      await fetch('http://localhost:5000/api/pqr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipo: 'Pedido Personalizado',
          nombre: formData.nombre,
          email: formData.email,
          celular: formData.celular,
          mensaje: `
            Pedido Personalizado:
            - Tipo de Licor: ${formData.tipoLicor}
            - Sabor/Notas: ${formData.sabor || 'No especificado'}
            - Empaque: ${formData.empaque}
            - Cantidad: ${formData.cantidad}
            - Mensaje Adicional: ${formData.mensaje || 'Ninguno'}
          `
        }),
      });

      setExito(true);
      setFormData({
        nombre: '',
        email: '',
        celular: '',
        tipoLicor: '',
        sabor: '',
        empaque: '',
        cantidad: 1,
        mensaje: ''
      });
      setErrores({});
      setTimeout(() => setExito(false), 5000);
    } catch (error) {
      console.error('Error al enviar pedido personalizado:', error);
    }
  };

  return (
    <section id="personalizados" className="custom-products-section">
      <div className="container">
        <h2 className="section-title">Productos Personalizados</h2>
        <div className="custom-content">
          <div className="custom-intro">
            <div className="custom-intro-text">
              <h3>Crea tu Licor Perfecto</h3>
              <p>
                En DRINK HOUSE te ofrecemos la posibilidad de personalizar tu licor 
                según tus gustos y preferencias. Elige el tipo de licor, las notas 
                de sabor que prefieras y el empaque que mejor se adapte a tu estilo.
              </p>
              <ul className="custom-benefits">
                <li><i className="fas fa-check-circle"></i> Licor 100% personalizado</li>
                <li><i className="fas fa-check-circle"></i> Empaque exclusivo</li>
                <li><i className="fas fa-check-circle"></i> Asesoría experta</li>
                <li><i className="fas fa-check-circle"></i> Entrega garantizada</li>
              </ul>
            </div>
            <div className="custom-intro-image">
              <div className="custom-image-placeholder">
                <i className="fas fa-wine-bottle"></i>
              </div>
            </div>
          </div>
          
          {exito && (
            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              ¡Tu pedido personalizado ha sido enviado exitosamente! Nos pondremos en contacto contigo pronto.
            </div>
          )}
          
          <form className="custom-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>1. Datos de Contacto</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre Completo *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />
                  {errores.nombre && <span className="error-message">{errores.nombre}</span>}
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errores.email && <span className="error-message">{errores.email}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Celular *</label>
                <input
                  type="tel"
                  value={formData.celular}
                  onChange={(e) => setFormData({ ...formData, celular: e.target.value })}
                  placeholder="3001234567"
                />
                {errores.celular && <span className="error-message">{errores.celular}</span>}
              </div>
            </div>

            <div className="form-section">
              <h3>2. Tu Licor Personalizado</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Tipo de Licor *</label>
                  <select
                    value={formData.tipoLicor}
                    onChange={(e) => setFormData({ ...formData, tipoLicor: e.target.value })}
                  >
                    <option value="">Selecciona un tipo</option>
                    <option value="whisky">Whisky</option>
                    <option value="vodka">Vodka</option>
                    <option value="ron">Ron</option>
                    <option value="tequila">Tequila</option>
                    <option value="ginebra">Ginebra</option>
                    <option value="mezcal">Mezcal</option>
                    <option value="brandyy">Brandy</option>
                  </select>
                  {errores.tipoLicor && <span className="error-message">{errores.tipoLicor}</span>}
                </div>
                <div className="form-group">
                  <label>Cantidad *</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.cantidad}
                    onChange={(e) => setFormData({ ...formData, cantidad: parseInt(e.target.value) || 1 })}
                  />
                  {errores.cantidad && <span className="error-message">{errores.cantidad}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Sabor o Notas Deseadas</label>
                <select
                  value={formData.sabor}
                  onChange={(e) => setFormData({ ...formData, sabor: e.target.value })}
                >
                  <option value="">Sin preferencia específica</option>
                  <option value="vainilla">Vainilla</option>
                  <option value="caramelo">Caramelo</option>
                  <option value="frutas">Frutas Tropicales</option>
                  <option value="roble">Roble/Ahumado</option>
                  <option value="citricos">Cítricos</option>
                  <option value="especias">Especias</option>
                  <option value="chocolate">Chocolate</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <h3>3. Empaque</h3>
              <div className="packaging-options">
                <label className={`packaging-option ${formData.empaque === 'clasico' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="empaque"
                    value="clasico"
                    checked={formData.empaque === 'clasico'}
                    onChange={(e) => setFormData({ ...formData, empaque: e.target.value })}
                  />
                  <div className="packaging-content">
                    <i className="fas fa-box"></i>
                    <h4>Empaque Clásico</h4>
                    <p>Elegante y tradicional</p>
                  </div>
                </label>
                <label className={`packaging-option ${formData.empaque === 'premium' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="empaque"
                    value="premium"
                    checked={formData.empaque === 'premium'}
                    onChange={(e) => setFormData({ ...formData, empaque: e.target.value })}
                  />
                  <div className="packaging-content">
                    <i className="fas fa-gift"></i>
                    <h4>Empaque Premium</h4>
                    <p>Lujo y sofisticación</p>
                  </div>
                </label>
                <label className={`packaging-option ${formData.empaque === 'personalizado' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="empaque"
                    value="personalizado"
                    checked={formData.empaque === 'personalizado'}
                    onChange={(e) => setFormData({ ...formData, empaque: e.target.value })}
                  />
                  <div className="packaging-content">
                    <i className="fas fa-palette"></i>
                    <h4>Empaque 100% Personalizado</h4>
                    <p>Diseño exclusivo para ti</p>
                  </div>
                </label>
              </div>
              {errores.empaque && <span className="error-message">{errores.empaque}</span>}
            </div>

            <div className="form-section">
              <h3>4. Mensaje Adicional</h3>
              <div className="form-group">
                <label>¿Alguna especificación o detalle adicional?</label>
                <textarea
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  rows={4}
                  placeholder="Cuéntanos más detalles sobre tu pedido personalizado..."
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn-primary btn-custom">
              <i className="fas fa-paper-plane"></i> Enviar Pedido Personalizado
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CustomProducts;
