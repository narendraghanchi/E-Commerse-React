import React, { useContext } from 'react'
import './CartItems.css'
import { ShopContext } from '../Context/ShopContext'

import remove_icon from '../assest/cart_cross_icon.png'
const cartItems = () => {

    const {all_product,cartItems,removefromcart} = useContext(ShopContext);
  return (
    <div className='cart_item'>
        <div className="cart_format_main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
           <hr />
           {all_product.map((e)=>{

            if(cartItems[e.id]>0)
            {
                return <div  key={e.id}>
           <div className="cartitem_format cart_format_main ">
            <img src={e.image} alt="" className='carticon-product-icon'/>
            <p>
               {e.name}
            </p>
            <p>{e.new_price}</p>
            <button className='cartitem-quantity'>{cartItems[e.id]}</button>
            <p>{e.new_price*cartItems[e.id]}</p>
            

            <img  src={remove_icon} onClick={()=>{
                removefromcart(e.id)
            }} alt="" style={{width:'20px' , height:'20px'}} />
           
           </div>
           <hr className='hhr' />
           </div>
            }
            return null
       

            
           })}


           <div className="total-amout">
            <div className="total">
                <h3>Cart Total</h3>

                <div className="duo">
                    <p>subtotal</p>
                    <p>$0</p>
                   
                </div>
               
                
                 <div className="duo">
                    <p>Shipping Fee</p>
                    <p>Free</p>
                </div>

              
            
                 <div className="duo main-block">
                    <p>Total</p>
                    <p>$0</p>
                  
                </div>
             
            </div>

            <div className="left-promocode">
                <p>If you have a promo code enter it here</p>

                <div className="promocode">
                    <input type="text" placeholder='promo code' />
                    <button >submit</button>
                </div>
            </div>
           </div>
    </div>
  )
}

export default cartItems