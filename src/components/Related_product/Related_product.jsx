import React from 'react';
import './Related_product.css';
import data_product from '../assest/data';
import Item from '../Item/Item';
const Related_product = () => {
  return (
    <div className='relatedproduct'>
        <h3>Related Product</h3>
        <hr />
        <div className="related_items">
            {data_product.map((elem,idx)=>{
                  return <Item key={idx} id={elem.id} img={elem.image} name={elem.name} new_price={elem.new_price} old_price={elem.old_price} />
            })}
        </div>
    </div>
  )
}

export default Related_product;