import React, { useState } from 'react';

interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface CheckoutProps {
  cartItems: CartItem[];
  onClose: () => void;
  onConfirm: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cartItems, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    celular: '',
    direccion: '',
    metodoPago: 'tarjeta'
  });
  const [paymentData, setPaymentData] = useState({
    numeroTarjeta: '',
    nombreTarjeta: '',
    fechaExpiracion: '',
    cvv: ''
  });
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  const total = cartItems.reduce((sum, item) => sum + (item.precio * item.quantity), 0);

  const validarEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarCelular = (celular: string) => {
    const regex = /^3\d{9}$/;
    return regex.test(celular);
  };

  const validarTarjeta = (numero: string) => {
    const regex = /^\d{16}$/;
    return regex.test(numero.replace(/\s/g, ''));
  };

  const validarCVV = (cvv: string) => {
    const regex = /^\d{3,4}$/;
    return regex.test(cvv);
  };

  const validarFecha = (fecha: string) => {
    const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    return regex.test(fecha);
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

    if (!formData.direccion.trim()) {
      nuevosErrores.direccion = 'La dirección es obligatoria';
    }

    if (formData.metodoPago === 'tarjeta') {
      if (!paymentData.numeroTarjeta) {
        nuevosErrores.numeroTarjeta = 'El número de tarjeta es obligatorio';
      } else if (!validarTarjeta(paymentData.numeroTarjeta)) {
        nuevosErrores.numeroTarjeta = 'El número de tarjeta debe tener 16 dígitos';
      }

      if (!paymentData.nombreTarjeta.trim()) {
        nuevosErrores.nombreTarjeta = 'El nombre en la tarjeta es obligatorio';
      }

      if (!paymentData.fechaExpiracion) {
        nuevosErrores.fechaExpiracion = 'La fecha de expiración es obligatoria';
      } else if (!validarFecha(paymentData.fechaExpiracion)) {
        nuevosErrores.fechaExpiracion = 'Formato inválido (MM/AA)';
      }

      if (!paymentData.cvv) {
        nuevosErrores.cvv = 'El CVV es obligatorio';
      } else if (!validarCVV(paymentData.cvv)) {
        nuevosErrores.cvv = 'El CVV debe tener 3-4 dígitos';
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    setProcessing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const orderData = {
        cliente: formData,
        productos: cartItems.map(item => ({
          id: item.id,
          nombre: item.nombre,
          precio: item.precio,
          cantidad: item.quantity
        })),
        total: total,
        metodoPago: formData.metodoPago
      };

      await fetch('http://localhost:5000/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      setSuccess(true);
      setTimeout(() => {
        onConfirm();
      }, 3000);
    } catch (error) {
      console.error('Error al procesar el pedido:', error);
    } finally {
      setProcessing(false);
    }
  };

  if (success) {
    return (
      <div className="checkout-overlay">
        <div className="checkout-container success">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h2>¡Pedido Realizado con Éxito!</h2>
          <p>Gracias por tu compra. Tu pedido ha sido procesado correctamente.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-overlay">
      <div className="checkout-container">
        <div className="checkout-header">
          <h2>Checkout</h2>
          <button className="checkout-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section">
            <h3>Información de Envío</h3>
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
            <div className="form-row">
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
            <div className="form-group">
              <label>Dirección de Envío *</label>
              <textarea
                value={formData.direccion}
                onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                rows={3}
              ></textarea>
              {errores.direccion && <span className="error-message">{errores.direccion}</span>}
            </div>
          </div>

          <div className="checkout-section">
            <h3>Método de Pago</h3>
            <div className="payment-methods">
              <label className="payment-option">
                <input
                  type="radio"
                  name="metodoPago"
                  value="tarjeta"
                  checked={formData.metodoPago === 'tarjeta'}
                  onChange={(e) => setFormData({ ...formData, metodoPago: e.target.value })}
                />
                <i className="fas fa-credit-card"></i> Tarjeta de Crédito/Débito
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  name="metodoPago"
                  value="contraentrega"
                  checked={formData.metodoPago === 'contraentrega'}
                  onChange={(e) => setFormData({ ...formData, metodoPago: e.target.value })}
                />
                <i className="fas fa-money-bill-wave"></i> Contraentrega
              </label>
            </div>

            {formData.metodoPago === 'tarjeta' && (
              <div className="card-details">
                <div className="form-group">
                  <label>Número de Tarjeta *</label>
                  <input
                    type="text"
                    value={paymentData.numeroTarjeta}
                    onChange={(e) => setPaymentData({ ...paymentData, numeroTarjeta: e.target.value })}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {errores.numeroTarjeta && <span className="error-message">{errores.numeroTarjeta}</span>}
                </div>
                <div className="form-group">
                  <label>Nombre en la Tarjeta *</label>
                  <input
                    type="text"
                    value={paymentData.nombreTarjeta}
                    onChange={(e) => setPaymentData({ ...paymentData, nombreTarjeta: e.target.value })}
                    placeholder="JUAN PEREZ"
                  />
                  {errores.nombreTarjeta && <span className="error-message">{errores.nombreTarjeta}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha de Expiración *</label>
                    <input
                      type="text"
                      value={paymentData.fechaExpiracion}
                      onChange={(e) => setPaymentData({ ...paymentData, fechaExpiracion: e.target.value })}
                      placeholder="MM/AA"
                      maxLength={5}
                    />
                    {errores.fechaExpiracion && <span className="error-message">{errores.fechaExpiracion}</span>}
                  </div>
                  <div className="form-group">
                    <label>CVV *</label>
                    <input
                      type="text"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                      placeholder="123"
                      maxLength={4}
                    />
                    {errores.cvv && <span className="error-message">{errores.cvv}</span>}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="checkout-section order-summary">
            <h3>Resumen del Pedido</h3>
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-item">
                  <span>{item.nombre} x {item.quantity}</span>
                  <span>{formatPrice(item.precio * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-price">{formatPrice(total)}</span>
            </div>
          </div>

          <button type="submit" className="btn-confirm-payment" disabled={processing}>
            {processing ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Procesando...
              </>
            ) : (
              <>
                <i className="fas fa-lock"></i> Confirmar Pago
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
