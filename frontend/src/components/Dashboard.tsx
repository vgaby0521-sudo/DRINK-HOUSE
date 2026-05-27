import React, { useState, useEffect } from 'react';

interface DashboardProps {
  user: any;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [productos, setProductos] = useState<any[]>([]);
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user.rol === 'admin' || user.rol === 'trabajador') {
      fetchData();
    }
  }, [user.rol]);

  const fetchData = async () => {
    try {
      const [productosRes, pedidosRes, usuariosRes] = await Promise.all([
        fetch('http://localhost:5000/api/productos'),
        fetch('http://localhost:5000/api/pedidos'),
        user.rol === 'admin' ? fetch('http://localhost:5000/api/desarrolladores') : Promise.resolve({ json: () => [] })
      ]);

      const productosData = await productosRes.json();
      const pedidosData = await pedidosRes.json();
      const usuariosData = await usuariosRes.json();

      setProductos(productosData);
      setPedidos(pedidosData);
      setUsuarios(usuariosData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStockStatus = (stock: number) => {
    if (stock <= 0) return { text: 'Agotado', color: '#e74c3c' };
    if (stock < 5) return { text: 'Bajo', color: '#f39c12' };
    return { text: 'Disponible', color: '#27ae60' };
  };

  const getRolColor = (rol: string) => {
    switch (rol) {
      case 'admin': return '#e74c3c';
      case 'trabajador': return '#f39c12';
      case 'cliente': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <section className="dashboard-section" id="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h2 className="section-title">
            <i className="fas fa-tachometer-alt"></i> Panel de {user.rol === 'admin' ? 'Administrador' : user.rol === 'trabajador' ? 'Trabajador' : 'Cliente'}
          </h2>
          <div className="user-info-header">
            <span className="user-name-header">
              <i className="fas fa-user-circle"></i> {user.nombre}
            </span>
            <span 
              className="user-role-badge"
              style={{ background: getRolColor(user.rol) }}
            >
              {user.rol.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Panel de Cliente */}
        {user.rol === 'cliente' && (
          <div className="client-dashboard">
            <div className="dashboard-welcome">
              <h3>¡Bienvenido a DRINK HOUSE!</h3>
              <p>Aquí puedes ver tus pedidos y gestionar tu cuenta.</p>
            </div>
            
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <i className="fas fa-shopping-bag"></i>
                <h4>Mis Pedidos</h4>
                <p>Próximamente podrás ver el historial de tus pedidos aquí.</p>
              </div>
              
              <div className="dashboard-card">
                <i className="fas fa-user-edit"></i>
                <h4>Mis Datos</h4>
                <p>Próximamente podrás editar tu información personal aquí.</p>
              </div>
              
              <div className="dashboard-card">
                <i className="fas fa-heart"></i>
                <h4>Favoritos</h4>
                <p>Próximamente podrás guardar tus productos favoritos aquí.</p>
              </div>
            </div>
          </div>
        )}

        {/* Panel de Trabajador */}
        {user.rol === 'trabajador' && (
          <div className="worker-dashboard">
            <div className="dashboard-stats">
              <div className="stat-card">
                <i className="fas fa-box"></i>
                <div className="stat-info">
                  <h3>{productos.length}</h3>
                  <p>Productos</p>
                </div>
              </div>
              
              <div className="stat-card">
                <i className="fas fa-shopping-cart"></i>
                <div className="stat-info">
                  <h3>{pedidos.length}</h3>
                  <p>Pedidos</p>
                </div>
              </div>
            </div>

            <div className="dashboard-section-content">
              <h3><i className="fas fa-warehouse"></i> Gestión de Inventario</h3>
              {loading ? (
                <div className="loading">Cargando...</div>
              ) : (
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Stock</th>
                        <th>Estado</th>
                        <th>Precio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productos.map((producto) => {
                        const stockStatus = getStockStatus(producto.stock);
                        return (
                          <tr key={producto.id}>
                            <td><strong>{producto.nombre}</strong></td>
                            <td>{producto.categoria}</td>
                            <td>{producto.stock}</td>
                            <td>
                              <span className="stock-badge" style={{ background: stockStatus.color }}>
                                {stockStatus.text}
                              </span>
                            </td>
                            <td><strong>${producto.precio.toLocaleString()}</strong></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Panel de Administrador */}
        {user.rol === 'admin' && (
          <div className="admin-dashboard">
            <div className="dashboard-stats">
              <div className="stat-card">
                <i className="fas fa-box"></i>
                <div className="stat-info">
                  <h3>{productos.length}</h3>
                  <p>Productos</p>
                </div>
              </div>
              
              <div className="stat-card">
                <i className="fas fa-shopping-cart"></i>
                <div className="stat-info">
                  <h3>{pedidos.length}</h3>
                  <p>Pedidos</p>
                </div>
              </div>
              
              <div className="stat-card">
                <i className="fas fa-users"></i>
                <div className="stat-info">
                  <h3>{usuarios.length}</h3>
                  <p>Equipo</p>
                </div>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="dashboard-section-content">
                <h3><i className="fas fa-warehouse"></i> Productos</h3>
                {loading ? (
                  <div className="loading">Cargando...</div>
                ) : (
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Producto</th>
                          <th>Stock</th>
                          <th>Precio</th>
                        </tr>
                      </thead>
                      <tbody>
                        {productos.map((producto) => {
                          const stockStatus = getStockStatus(producto.stock);
                          return (
                            <tr key={producto.id}>
                              <td><strong>{producto.nombre}</strong></td>
                              <td>
                                <span className="stock-badge" style={{ background: stockStatus.color }}>
                                  {producto.stock}
                                </span>
                              </td>
                              <td><strong>${producto.precio.toLocaleString()}</strong></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="dashboard-section-content">
                <h3><i className="fas fa-users"></i> Equipo de Trabajo</h3>
                {loading ? (
                  <div className="loading">Cargando...</div>
                ) : (
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Nombre</th>
                          <th>Rol</th>
                          <th>Celular</th>
                        </tr>
                      </thead>
                      <tbody>
                        {usuarios.map((dev) => (
                          <tr key={dev.id}>
                            <td><strong>{dev.nombre}</strong></td>
                            <td>{dev.rol}</td>
                            <td>{dev.celular}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
