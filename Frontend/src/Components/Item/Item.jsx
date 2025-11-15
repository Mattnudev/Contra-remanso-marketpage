import React, { useContext } from 'react';
import './Item.css'; // <-- Asegúrate de que este archivo exista o créalo
import { ShopContext } from '../../Context/ShopContext';

const Item = (props) => {
  const { cartItems, addToCart, removeOneFromCart } = useContext(ShopContext);
  const qty = cartItems && cartItems[props.id] ? cartItems[props.id] : 0;
  return (
    <div className='item'>
      <img src={props.image} alt={props.name} />
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-price-new">
          ${props.new_price}
          
       {props.old_price && (
          <div className="item-price-old">
            ${props.old_price}
          </div>
        )}
        </div>
        <div className="item-actions">
          {qty > 0 ? (
            <div className="qty-controls">
              <button onClick={() => removeOneFromCart(props.id)}>-</button>
              <span className="qty">{qty}</span>
              <button onClick={() => addToCart(props.id)}>+</button>
            </div>
          ) : (
            <button className="add-to-cart" onClick={() => addToCart(props.id)}>Agregar al carrito</button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Item;