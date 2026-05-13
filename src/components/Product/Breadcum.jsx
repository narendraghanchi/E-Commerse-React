import React from 'react'
import arrow_icon from '../assest/breadcrum_arrow.png'
import './Breadcrum.css'
const Breadcum = (props) => {

    const {product}= props;
  return (
    <div className='breadcom'>
      <p>
             HOME <img src={arrow_icon} alt="" /> Shop <img src={arrow_icon} alt="" /> {product.category} <img src={arrow_icon} alt="" /> {product.name}

      </p>
    </div>
  )
}

export default Breadcum