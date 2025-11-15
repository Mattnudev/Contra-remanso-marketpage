import React from 'react';
import './Popular.css';
import all_product from '../Assets/all_product.js'; // <-- 1. IMPORTACIÓN CORREGIDA
import Item from '../Item/Item';

const Popular = () => {
  return (
    <div className='popular'>
      <h1>Lo mas vendido</h1> {/* (Ya lo tenías bien) */}
      <hr />
      <div className="popular-item">
        {/* 2. MAP CORREGIDO: TOMA TUS PRODUCTOS Y SACA LOS PRIMEROS 4 */}
        {all_product.slice(0, 4).map((item, i) => { 
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        })}
      </div>
    </div>
  )
}

export default Popular;