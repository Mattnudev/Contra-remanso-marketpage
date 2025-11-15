import React from 'react'
import './Offers.css'
import miOfertaImage from '../Assets/huaso_modelo.png'
const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
        <h1>Exclusivo</h1>
        <h1>Nuevos productos para ti</h1>
        <button>Revisar ahora</button>
      </div>
      <div className="offers-right">
        <img src={miOfertaImage} alt="" />
      </div>
    </div>
  )
}

export default Offers