import React, { useContext } from 'react'
import './Productdisplay.css'
import star_icon from '../assest/star_icon.png'
import star_dull from '../assest/star_dull_icon.png'
import { ShopContext } from '../Context/ShopContext'
const Productdisplay = (props) => {

    const {product}=props;
    const {addtocart} =useContext(ShopContext);
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
             <div className="productdisplayleft-img">
                  <img src={product.image} alt="" />
                      <img src={product.image} alt="" />
                   <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                </div>
            
           <div className="left_big_img">
              <img className='big_img' src={product.image} alt="" />
             </div>

             </div>
             

     <div className="productdisplay_right_detail">
       <h1>{product.name}</h1>

       <div className="star_rating">
        <img src={star_icon} alt="" />
        <img src={star_icon} alt="" />
        <img src={star_icon} alt="" />
        <img src={star_icon} alt="" />
        <img src={star_dull} alt="" />
      

       <p>
        (122)
       </p>
        </div>

        <div className="productdisplay_price">
            <h5>{product.old_price}</h5>
            <h4>{product.new_price}</h4>
        </div>

        <div className="info">
            <p>A lightfull costly and silly clooth apecial shirt and mordern and atractive combo with best quality special for men and women</p>
        </div>

        <div className="selected_size">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
        </div>

        <button className="btnwith" onClick={()=>{
            addtocart(product.id)
        }} >Add TO Card</button>
     </div>
    </div>
  )
}

export default Productdisplay