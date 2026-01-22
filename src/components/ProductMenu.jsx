import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import ProductCard from './ProductCard';
import './ProductMenu.css';

const ProductMenu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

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

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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

        <div className="menu-controls">
          <div className="search-wrapper">
            <div className="search-bar glass">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="¿Qué se te antoja hoy? (ej: Pizza...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button className="clear-search" onClick={() => setSearchTerm('')}>✕</button>
              )}
            </div>
          </div>

          <div className="category-scroll-container">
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
          </div>
        </div>

        <div className="products-grid grid grid-auto-fit">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="no-products">
              <p>
                {searchTerm 
                  ? `No encontramos nada que coincida con "${searchTerm}"` 
                  : 'No hay productos disponibles en esta categoría'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductMenu;
