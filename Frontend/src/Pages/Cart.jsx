import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { Link } from 'react-router-dom'; // Para el botón de volver a la tienda
import './Cart.css';

const Cart = () => {
  const { 
    cartProducts, 
    addToCart, 
    removeOneFromCart, 
    removeItem, 
    cartTotal, 
    checkout 
  } = useContext(ShopContext);

  // --- VISTA: CARRITO VACÍO ---
  if (cartProducts.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Tu carrito está vacío</h2>
        <p>¡Parece que aún no has añadido nada!</p>
        <Link to="/" className="btn-continue">
          Volver a la Tienda
        </Link>
      </div>
    );
  }

  // --- VISTA: CON PRODUCTOS ---
  return (
    <div className="cart-container">
      <h1 className="cart-title">Tu Carrito de Compras</h1>

      <div className="cart-content">
        {/* SECCIÓN IZQUIERDA: ITEMS */}
        <div className="cart-items">
          {cartProducts.map((product) => (
            <div key={product.id} className="cart-item-card">
              
              <div className="item-img-wrapper">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="item-details">
                <h3>{product.name}</h3>
                <p className="item-category">Categoría: {product.category}</p>
                <p className="item-price">${product.new_price.toLocaleString()}</p>
              </div>

              <div className="item-quantity">
                <button onClick={() => removeOneFromCart(product.id)}>-</button>
                <span>{product.qty}</span>
                <button onClick={() => addToCart(product.id)}>+</button>
              </div>

              <div className="item-total">
                <p>${(product.new_price * product.qty).toLocaleString()}</p>
              </div>

              <button 
                className="btn-remove" 
                onClick={() => removeItem(product.id)}
                title="Eliminar producto"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* SECCIÓN DERECHA: RESUMEN */}
        <div className="cart-summary">
          <h2>Resumen del Pedido</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Envío</span>
            <span className="free-shipping">Gratis</span>
          </div>
          <hr />
          <div className="summary-row total">
            <span>Total</span>
            <span>${cartTotal.toLocaleString()}</span>
          </div>

          <button className="btn-checkout" onClick={checkout}>
            PROCEDER AL PAGO
          </button>
          
          <div className="secure-checkout">
            🔒 Pago 100% Seguro
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;