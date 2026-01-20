import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import ProductCard from './ProductCard';
import './ProductMenu.css';

const ProductMenu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los productos. Por favor, intenta de nuevo.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', label: '🍽️ Todos' },
    { id: 'pizza', label: '🍕 Pizzas' },
    { id: 'salchipapa', label: '🍟 Salchipapas' },
    { id: 'lasaña', label: '🍝 Lasañas' },
    { id: 'perro', label: '🌭 Perros' },
    { id: 'hamburguesa', label: '🍔 Hamburguesas' },
    { id: 'bebida', label: '🥤 Bebidas' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  if (loading) {
    return (
      <section className="product-menu">
        <div className="container">
          <div className="loading">Cargando delicioso menú... 🍕</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="product-menu">
        <div className="container">
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchProducts} className="btn btn-primary">
              Reintentar
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="product-menu">
      <div className="container">
        <div className="menu-header">
          <h2 className="menu-title">Nuestro Menú</h2>
          <p className="menu-subtitle">
            Descubre nuestras deliciosas opciones preparadas con ingredientes frescos
          </p>
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="products-grid grid grid-auto-fit">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="no-products">
              <p>No hay productos disponibles en esta categoría</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductMenu;
