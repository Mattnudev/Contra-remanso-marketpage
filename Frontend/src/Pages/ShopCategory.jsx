import React, { useContext } from 'react';
import './ShopCategory.css'; // Asegúrate que la ruta del CSS sea correcta
import { ShopContext } from '../Context/ShopContext'; // <--- IMPORTANTE: Importamos el contexto
import Item from '../Components/Item/Item'; // Asegúrate de tener este componente

const ShopCategory = (props) => {
  
  // 1. Aquí está el truco:
  // En lugar de importar el archivo js, extraemos 'all_product' del Contexto.
  // Como el contexto se actualiza cuando agregas algo en el Admin, esta lista también se actualizará sola.
  const { all_product } = useContext(ShopContext);

  return (
    <div className='shop-category'>
      {/* Puedes poner un banner aquí si quieres */}
      {/* <img className='shopcategory-banner' src={props.banner} alt="" /> */}
      
      <div className="shopcategory-indexSort">
        <p>
          <span>Mostrando 1-12</span> de {all_product.filter(item => item.category === props.category).length} productos
        </p>
        <div className="shopcategory-sort">
          Ordenar por <img src={/* tu icono de dropdown */ ""} alt="" />
        </div>
      </div>

      <div className="shopcategory-products">
        {/* 2. Recorremos la lista VIVA del contexto */}
        {all_product.map((item, i) => {
          // 3. Filtramos: Solo mostramos si la categoría coincide
          if (props.category === item.category) {
            return (
              <Item 
                key={i} 
                id={item.id} 
                name={item.name} 
                image={item.image} 
                new_price={item.new_price} 
                old_price={item.old_price} 
              />
            );
          } else {
            return null;
          }
        })}
      </div>
      
      <div className="shopcategory-loadmore">
        Explorar más
      </div>
    </div>
  );
}

export default ShopCategory;