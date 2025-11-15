import React, { useState, useContext } from 'react'
import './Navbar.css'

import logo from '../Assets/logo_contra_remanso (2).png';
import cart_icon from '../Assets/cart_icon.png'
import { Link, useLocation } from 'react-router-dom' // <-- 1. Agregamos useLocation
import { ShopContext } from '../../Context/ShopContext';

export const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation(); // <-- 2. Obtenemos la ruta actual
  
  // Traemos el contador del carrito directamente aquí
  const { cartCount } = useContext(ShopContext);

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="logo_contra_remanso" />
        <p>Contra Remanso</p>
      </div>
      
      <ul className={menuOpen ? "nav-menu open" : "nav-menu"}>
      
        <li>
          <Link style={{textDecoration: 'none'}} to='/'>Tienda</Link>
          {location.pathname === '/' ? <hr/> : <></>}
        </li>

        <li>
          <Link style={{textDecoration: 'none'}} to='/artesanias'>Artesanias</Link>
          {location.pathname === '/artesanias' ? <hr/> : <></>}
        </li>

        <li>
          <Link style={{textDecoration: 'none'}} to='/ponchos'>Ponchos</Link>
          {location.pathname === '/ponchos' ? <hr/> : <></>}
        </li>

        <li>
          <Link style={{textDecoration: 'none'}} to='/sombreros'>Sombreros</Link>
          {location.pathname === '/sombreros' ? <hr/> : <></>}
        </li>

      </ul>

      <div className="nav-login-cart">
        
        {/* Botón Hamburguesa */}
        <div className="nav-toggle" onClick={() => {setMenuOpen(!menuOpen)}}>
          ☰
        </div>

        {/* Ícono del Carrito */}
        <Link to='/cart'><img src={cart_icon} alt="" /></Link>
        
        {/* Contador del Carrito */}
        <div className="nav-cart-count">
           {cartCount || 0}
        </div>

      </div>
    </div>
  )
}

// (Ya no necesitas el componente extra CartCount abajo, lo integramos 