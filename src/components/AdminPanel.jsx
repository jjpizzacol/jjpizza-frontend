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
                    <div>
                        <h2>Gestión de Productos</h2>
                        <p className="subtitle">{products.length} productos en el menú</p>
                    </div>
                    <button className="add-product-btn" onClick={handleAddProduct}>
                         <span>+</span> Nuevo Producto
                    </button>
                </header>

                {error && <div className="admin-error-alert">{error}</div>}

                <div className="admin-content-card glass">
                    {loading ? (
                        <div className="admin-loading">Cargando productos...</div>
                    ) : products.length === 0 ? (
                        <div className="admin-empty">No hay productos disponibles. ¡Crea el primero!</div>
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
                                    {products.map(product => (
                                        <tr key={product._id}>
                                            <td>
                                                <img src={product.image} alt={product.name} className="table-img" />
                                            </td>
                                            <td>
                                                <div className="product-name-cell">
                                                    <strong>{product.name}</strong>
                                                    <span className="product-desc-trunc">{product.description}</span>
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
