import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import CheckoutModal from './CheckoutModal';
import ConfirmModal from './ConfirmModal';
import './Cart.css';

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity,
    subtotal,
    deliveryFee,
    total,
    isCartOpen,
    closeCart
  } = useCart();

  const { addToast } = useToast();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleRemoveClick = (itemId) => {
    setItemToDelete(itemId);
  };

  const confirmRemove = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete);
      addToast('Producto eliminado del carrito', 'info');
      setItemToDelete(null);
    }
  };

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  return (
    <>
      <div className={`cart-overlay ${isCartOpen ? 'active' : ''}`} onClick={closeCart}></div>
      
      <aside className={`cart ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>🛒 Tu Pedido</h2>
          <button className="cart-close" onClick={closeCart} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon">🍕</div>
            <p>Tu carrito está vacío</p>
            <small>Agrega productos para comenzar tu pedido</small>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item._id} className="cart-item animate-fade-in">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <p className="cart-item-price">{formatPrice(item.price)}</p>
                    
                    <div className="cart-item-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => decreaseQuantity(item._id)}
                        aria-label="Disminuir cantidad"
                      >
                        −
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => increaseQuantity(item._id)}
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <button 
                      className="remove-btn"
                      onClick={() => handleRemoveClick(item._id)}
                      aria-label="Eliminar producto"
                    >
                      🗑️
                    </button>
                    <p className="cart-item-subtotal">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Domicilio:</span>
                <span>{formatPrice(deliveryFee)}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button className="checkout-btn btn btn-primary" onClick={handleCheckout}>
              Proceder al Pago
            </button>
          </>
        )}
      </aside>

      {isCheckoutOpen && (
        <CheckoutModal 
          isOpen={isCheckoutOpen} 
          onClose={() => setIsCheckoutOpen(false)} 
        />
      )}

      {itemToDelete && (
        <ConfirmModal
          isOpen={!!itemToDelete}
          onClose={() => setItemToDelete(null)}
          onConfirm={confirmRemove}
          title="Eliminar producto"
          message="¿Estás seguro de que quieres eliminar este producto de tu pedido?"
          confirmText="Eliminar"
          cancelText="Cancelar"
          type="danger"
        />
      )}
    </>
  );
};

export default Cart;
