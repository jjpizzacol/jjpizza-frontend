import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, getItemQuantity, increaseQuantity, decreaseQuantity } = useCart();
  const { addToast } = useToast();
  const quantity = getItemQuantity(product._id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getCategoryLabel = (category) => {
    const labels = {
      pizza: '🍕 Pizza',
      salchipapa: '🍟 Salchipapa',
      lasaña: '🍝 Lasaña',
      perro: '🌭 Perro',
      hamburguesa: '🍔 Hamburguesa',
      bebida: '🥤 Bebida'
    };
    return labels[category] || category;
  };

  const handleAddToCart = () => {
    addToCart(product);
    addToast(`¡${product.name} agregado al carrito!`, 'success');
  };

  return (
    <article className="product-card animate-fade-in">
      <div className="product-image-wrapper">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <div className="product-category-badge">
          {getCategoryLabel(product.category)}
        </div>
      </div>
      
      <div className="product-content">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          {product.available ? (
            <span className="badge badge-success">Disponible</span>
          ) : (
            <span className="badge badge-warning">Agotado</span>
          )}
        </div>
        
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          
          {quantity === 0 ? (
            <button 
              onClick={handleAddToCart}
              className="btn btn-primary btn-add"
              disabled={!product.available}
            >
              Agregar
            </button>
          ) : (
            <div className="quantity-controls">
              <button 
                className="quantity-btn"
                onClick={() => decreaseQuantity(product._id)}
                aria-label="Disminuir cantidad"
              >
                −
              </button>
              <span className="quantity-display">{quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => increaseQuantity(product._id)}
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

