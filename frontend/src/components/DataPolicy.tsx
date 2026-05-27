import React from 'react';

const DataPolicy: React.FC = () => {
  return (
    <section id="datos-personales" className="data-policy-section">
      <div className="container">
        <h2 className="section-title">Manejo de Datos Personales</h2>
        <div className="data-policy-content">
          <h3>1. Recolección de Datos</h3>
          <p>
            En DRINK HOUSE recolectamos los datos personales que usted nos proporciona voluntariamente, 
            como nombre, correo electrónico, número de teléfono y cualquier otra información que decida compartir 
            al interactuar con nuestra página web, formularios de contacto o al realizar compras.
          </p>
          
          <h3>2. Uso de los Datos</h3>
          <p>
            Los datos recolectados son utilizados para: brindarle un servicio personalizado, procesar sus pedidos, 
            enviar información relevante sobre nuestros productos y promociones, mejorar nuestra experiencia de usuario 
            y cumplir con las obligaciones legales correspondientes.
          </p>
          
          <h3>3. Seguridad de los Datos</h3>
          <p>
            Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos personales 
            contra acceso no autorizado, alteración, divulgación o destrucción.
          </p>
          
          <h3>4. Derechos del Titular de los Datos</h3>
          <p>
            Usted tiene derecho a acceder, rectificar, actualizar y solicitar la eliminación de sus datos personales. 
            Para ejercer estos derechos, puede contactarnos a través de nuestro formulario de PQR o al correo electrónico 
            info@drinkhouse.com.
          </p>
          
          <h3>5. Compartir Datos con Terceros</h3>
          <p>
            No compartimos sus datos personales con terceros, excepto cuando sea necesario para cumplir con obligaciones legales 
            o con proveedores de servicios que nos ayudan a operar nuestra página web y cumplir con sus pedidos, 
            siempre bajo estrictas medidas de confidencialidad.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DataPolicy;
