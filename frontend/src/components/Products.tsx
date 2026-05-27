import React, { useState, useEffect } from 'react';

interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ProductsProps {
  onAddToCart: (product: Product) => void;
}

const Products: React.FC<ProductsProps> = ({ onAddToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/productos');
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  if (loading) {
    return (
      <section id="productos" className="products-section">
        <div className="container">
          <h2 className="section-title">Nuestros Productos</h2>
          <div className="loading">Cargando productos...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="productos" className="products-section">
      <div className="container">
        <h2 className="section-title">Nuestros Productos</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <span className="product-category">{product.categoria}</span>
              </div>
              <div className="product-info">
                <h3>{product.nombre}</h3>
                <p className="product-description">{product.descripcion}</p>
                <div className="product-meta">
                  <span className="product-price">{formatPrice(product.precio)}</span>
                  <span className={`product-stock ${product.stock < 5 ? 'low' : ''}`}>
                    Stock: {product.stock}
                  </span>
                </div>
                <button 
                  className="btn-add-cart"
                  onClick={() => onAddToCart(product)}
                  disabled={product.stock === 0}
                >
                  <i className="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
