import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import './ProductForm.css';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    price: '',
    category: 'pizza',
    available: true
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const categories = [
    { value: 'pizza', label: 'Pizza' },
    { value: 'salchipapa', label: 'Salchipapa' },
    { value: 'lasaña', label: 'Lasaña' },
    { value: 'perro', label: 'Perro Caliente' },
    { value: 'hamburguesa', label: 'Hamburguesa' },
    { value: 'bebida', label: 'Bebida' }
  ];

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        image: product.image || '',
        price: product.price || '',
        category: product.category || 'pizza',
        available: product.available !== undefined ? product.available : true
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Optional: client-side size check (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('La imagen es demasiado grande (máx 5MB)');
      return;
    }

    try {
      setIsUploading(true);
      setUploadError('');
      const result = await productService.uploadImage(file);
      setFormData(prev => ({
        ...prev,
        image: result.url
      }));
    } catch (err) {
      setUploadError(err.message || 'Error al subir la imagen');
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price)
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content product-form-modal glass">
        <div className="modal-header">
          <h2>{product ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Nombre del Producto</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej: Pizza Especial"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="price">Precio (COP)</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Ej: 25000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Categoría</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="toggle-label">Disponibilidad</label>
                <div className="toggle-switch">
                  <input
                    type="checkbox"
                    id="available"
                    name="available"
                    checked={formData.available}
                    onChange={handleChange}
                  />
                  <label htmlFor="available" className="toggle-slider">
                    <span className="toggle-inner"></span>
                    <span className="toggle-switch-handle"></span>
                  </label>
                  <span className="toggle-text">
                    {formData.available ? 'Disponible' : 'Agotado'}
                  </span>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Imagen del Producto</label>
              <div className="upload-container">
                <div className="file-input-wrapper">
                  <button type="button" className="btn-upload">
                    {isUploading ? 'Subiendo...' : '📂 Seleccionar Imagen'}
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={isUploading}
                  />
                </div>
                <div className="url-input-divider">- o usa una URL -</div>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://ejemplo.com/imagen.jpg"
                  required
                />
              </div>
              {uploadError && <p className="upload-error-text">{uploadError}</p>}
              {isUploading && <div className="upload-spinner"></div>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe los ingredientes o detalles del producto..."
                rows="3"
                required
              />
            </div>

            {formData.image && (
              <div className="image-preview-container">
                <p>Vista previa:</p>
                <img src={formData.image} alt="Preview" className="image-preview" onError={(e) => e.target.style.display = 'none'} />
              </div>
            )}
          </div>

          <div className="modal-footer">
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Cancelar
              </button>
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isUploading}
              >
                {product ? 'Guardar Cambios' : 'Crear Producto'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
