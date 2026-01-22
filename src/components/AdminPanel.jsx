import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { productService } from '../services/api';
import ProductForm from './ProductForm';
import './AdminPanel.css';

const AdminPanel = () => {
    const { user, logout } = useAuth();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filterCategories = [
        { id: 'all', label: 'Todas' },
        { id: 'pizza', label: 'Pizzas' },
        { id: 'salchipapa', label: 'Salchipapas' },
        { id: 'lasaña', label: 'Lasañas' },
        { id: 'perro', label: 'Perros' },
        { id: 'hamburguesa', label: 'Hamburguesas' },
        { id: 'bebida', label: 'Bebidas' }
    ];

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await productService.getAllProducts();
            setProducts(data);
        } catch (err) {
            setError('No se pudieron cargar los productos');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });

    const highlightText = (text, highlight) => {
        if (!highlight || !highlight.trim()) {
            return <span>{text}</span>;
        }
        const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
        return (
            <span>
                {parts.map((part, i) => 
                    part.toLowerCase() === highlight.toLowerCase() ? 
                    <mark key={i} className="highlight">{part}</mark> : 
                    part
                )}
            </span>
        );
    };

    const handleAddProduct = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleDeleteProduct = async (id) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar este producto?')) return;

        try {
            await productService.deleteProduct(id);
            setProducts(products.filter(p => p._id !== id));
        } catch (err) {
            alert(err.message || 'Error al eliminar el producto');
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (editingProduct) {
                await productService.updateProduct(editingProduct._id, formData);
            } else {
                await productService.createProduct(formData);
            }
            setIsFormOpen(false);
            loadProducts();
        } catch (err) {
            alert(err.message || 'Error al guardar el producto');
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(price);
    };

    return (
        <div className="admin-wrapper">
            <nav className="admin-nav glass">
                <div className="admin-nav-content">
                    <div className="admin-nav-left">
                        <img src="/vite.svg" alt="Logo" className="admin-nav-logo" />
                        <h1>Admin JJ Pizza</h1>
                    </div>
                    <div className="admin-user-info">
                        <span>Hola, <strong>{user?.username}</strong></span>
                        <button onClick={logout} className="logout-btn">Cerrar Sesión</button>
                    </div>
                </div>
            </nav>

            <main className="admin-main">
                <header className="admin-header">
                    <div className="header-title-section">
                        <h2>Gestión de Productos</h2>
                        <p className="subtitle">{products.length} productos en el menú</p>
                    </div>
                    <div className="header-actions">
                        <div className="search-bar-container glass">
                            <span className="search-icon">🔍</span>
                            <input 
                                type="text" 
                                placeholder="Buscar por nombre o descripción..." 
                                value={searchTerm}
                                onChange={handleSearch}
                                className="search-input"
                            />
                            {searchTerm && (
                                <button className="clear-search" onClick={() => setSearchTerm('')}>✕</button>
                            )}
                        </div>
                        <button className="add-product-btn" onClick={handleAddProduct}>
                             <span>+</span> Nuevo Producto
                        </button>
                    </div>
                </header>

                <div className="admin-filters-container">
                    <div className="category-filters">
                        {filterCategories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {error && <div className="admin-error-alert">{error}</div>}

                <div className="admin-content-card glass">
                    {loading ? (
                        <div className="admin-loading">Cargando productos...</div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="admin-empty">
                            {searchTerm || selectedCategory !== 'all' ? 
                                `No se encontraron resultados para los filtros aplicados` : 
                                'No hay productos disponibles. ¡Crea el primero!'}
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Imagen</th>
                                        <th>Nombre</th>
                                        <th>Categoría</th>
                                        <th>Precio</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.map(product => (
                                        <tr key={product._id}>
                                            <td>
                                                <img src={product.image} alt={product.name} className="table-img" />
                                            </td>
                                            <td>
                                                <div className="product-name-cell">
                                                    <strong>{highlightText(product.name, searchTerm)}</strong>
                                                    <span className="product-desc-trunc">
                                                        {highlightText(product.description, searchTerm)}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`tag tag-${product.category}`}>
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td>{formatPrice(product.price)}</td>
                                            <td>
                                                <span className={`status-badge ${product.available ? 'status-available' : 'status-unavailable'}`}>
                                                    {product.available ? 'Disponible' : 'Agotado'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button 
                                                        className="btn-action edit" 
                                                        onClick={() => handleEditProduct(product)}
                                                        title="Editar"
                                                    >
                                                        ✏️
                                                    </button>
                                                    <button 
                                                        className="btn-action delete" 
                                                        onClick={() => handleDeleteProduct(product._id)}
                                                        title="Eliminar"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {isFormOpen && (
                <ProductForm 
                    product={editingProduct}
                    onSubmit={handleFormSubmit}
                    onCancel={() => setIsFormOpen(false)}
                />
            )}
        </div>
    );
};

export default AdminPanel;
