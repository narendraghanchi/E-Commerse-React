import React from 'react'
import './Popular.css'
import data from '../assest/data'
import Item from '../Item/Item'
const Popular= () => {
  return (
    <div className='product'>
        <div className='women'>
            <p>POPULAR IN WOMEN</p>
            <hr />
        </div>
        <div className='women_ite'>
            {data.map((elem,idx)=>{
                  return <Item  key={idx} id={elem.id} img={elem.image} name={elem.name} new_price={elem.new_price} old_price={elem.old_price} />
            })}
        </div>
    </div>
  )
}

export default Popular