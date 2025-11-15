import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png'
import arrow_icon from '../Assets/arrow.png'
import miHeroImage from '../Assets/caballoimpone.png';

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>Solo recien llegados</h2>
        <div>
          <div className="hero-hand-icon">
            <p>Nueva</p>
            <img src={hand_icon} alt="" />
          </div>
          <p>Coleccion</p>
          <p>Para todos</p>
        </div>
        <div className="hero-latest-btn">
          <div>Ultima coleccion</div>
          <img src={arrow_icon} alt="" />
        </div>
      </div>
      <div className="hero-right">
        <img src={miHeroImage} alt="" />
      </div>
    </div>
  )
}

export default Hero