import React, { useContext } from 'react'
import '../CSS/Shop_Category.css'
import { ShopContext } from '../Context/ShopContext'
import drop_down_icon from '../assest/dropdown_icon.png';
import Item from '../Item/Item';
const ShopCategory = (props) => {

  const {all_product} = useContext(ShopContext);
  return (
    <div className='Shop_category'>
              <div className="header_imh">
                <img src={props.banner} alt="" />
              </div>

              <div className="category_detail">
                <p><span>Showing 1-12</span>out of 36 product </p>
               <div className="sort">
                Sort By  <img src={drop_down_icon} />
               </div>
              </div>

              <div className="cetegory_icon">
                {all_product.map((elem,idx)=>{
                      if(props.category===elem.category)
                      {
                       return <Item  key={idx} id={elem.id} img={elem.image} name={elem.name} new_price={elem.new_price} old_price={elem.old_price} />
                      }
                      else{
                        return null

                      }
                })}
              </div>
    </div>
  )
}

export default ShopCategory