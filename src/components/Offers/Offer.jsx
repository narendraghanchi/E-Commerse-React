import React from 'react'
import './Offer.css'
import exclusive_img from '../assest/exclusive_image.png'
const Offer = () => {
  return (
    <div className='offer_main'>

        <div className="offer_left">
            <h3>Exclusive</h3>
            <h3>Offers For You</h3>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
             <button>Check Now</button>
        </div>

        <div className="offer_right">
           <img src={exclusive_img} alt="" />
        </div>
       
                                                                   
    </div>
  )
}

export default Offer