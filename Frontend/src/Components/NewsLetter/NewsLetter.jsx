import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>Obtén ofertas exclusivas en tu Email</h1>
      <p>Suscribete para tener mas informacion y estar informado</p>
      <div>
        <input type="email" placeholder='Ingresa tu correo' />
        <button>Suscribirse</button>
      </div>
    </div>
  )
}

export default NewsLetter