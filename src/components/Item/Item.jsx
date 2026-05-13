import React from 'react'
import './Item.css'
import {Link} from 'react-router-dom'
const Item = (prop) => {
  return (
    <div className='item_main'>

        <div className='img_con'>
          <Link to={`/product/${prop.id}`}> <img src={prop.img} onClick={window.scrollTo(0,0)}   alt="" /> </Link> 
        </div>
        <div className='item_name'>
            <p>{prop.name}</p>
        </div>
        <div className='item_price'>
            <h5>$ {prop.new_price}</h5>
            <h6>$ {prop.old_price}</h6>
        </div>

    </div>
  )
}

export default Item