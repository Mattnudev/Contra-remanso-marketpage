import React, { useState } from 'react'
import './Footer.css'
import instagram_icon from '../Assets/instagram_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'
import logo from '../Assets/logo_contra_remanso (2).png';
import { Link } from 'react-router-dom';

const Footer = () => {
  
   //estado para footer 
  const [showProducts, setShowProducts] = useState(false);
  const [showStores, setShowStores] = useState(false); 
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={logo} alt="logo_contra_remanso (2).png" />
        <p>Contra Remanso</p>
      </div>
      
      <ul className="footer-links">
        
        {/* --- SECCIÓN PRODUCTOS --- */}
        <li className="footer-products-trigger" onClick={() => setShowProducts(!showProducts)}>
          Productos
          {showProducts && (
            <ul className="footer-sub-menu">
              <li><Link to='/artesanias'>Artesanías</Link></li>
              <li><Link to='/ponchos'>Ponchos</Link></li>
              <li><Link to='/sombreros'>Sombreros</Link></li>
            </ul>
          )}
        </li>

        <li className="footer-products-trigger" onClick={() => setShowStores(!showStores)}>
          Tiendas
          {showStores && (
            <ul className="footer-sub-menu">
              <li>Valdes 512, Melipilla</li>
              <li>Roberto Bravo 57, Pomaire-Melipilla</li>
            </ul>
          )}
        </li>
        <li className="footer-products-trigger" onClick={() => setShowAbout(!showAbout)}>
          Acerca de nosotros
          
          {showAbout && (
            <ul className="footer-sub-menu">
              <li className = "no-link" style={{ maxWidth: '300px', textAlign: 'center', lineHeight: '1.5', fontSize: '14px' }}>
                Pyme familiar dedicada a la venta de textileria y distintas artesanias con mas de 30 años de recorrido.
              </li>
            </ul>
          )}
        </li>

        <li>Contacto</li>
      </ul>

      <div className="footer-social-icons">
        <div className="footer-icon-container">
          <a href="https://www.instagram.com/contra_remanso" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="" />
          </a>
        </div>
        
        <div className="footer-icon-container">
          <a href="https://wa.me/56963139048" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp_icon} alt="Whatsapp" />
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2025 - Todos Los Derechos Reservados</p>
      </div>
    </div>
  )
}

export default Footer