import React from 'react';
import './NewCollections.css';
import all_product from '../Assets/all_product.js'; 
import Item from '../Item/Item';

const NewCollections = () => {
  return (
    <div className='new-collections'>
      <h1>NUEVA COLECCIÓN</h1>
      <hr />
      
      {/* AQUÍ ESTÁ EL CAMBIO:
        Usamos "popular-item" para que tome la misma
        cuadrícula de 4 columnas que la sección "Populares".
      */}
      <div className="new-collections-item"> 
        
        {all_product.slice(10, 18).map((item, i) => { 
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        })}

      </div>
    </div>
  )
}

export default NewCollections;