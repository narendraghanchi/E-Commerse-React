import React from 'react'
import './New_collection.css'
import new_collections from '../assest/new_collections'
import Item from '../Item/Item'
const New_collection = () => {
  return (
    <div>
        <div className='new_collectionmain'>
            <h3>New Collection   <hr /></h3>
          
        </div>
        <div className='new_col_item'>
        {new_collections.map((elem,idx)=>{
          return <Item key={idx} id={elem.id} img={elem.image} name={elem.name} new_price={elem.new_price} old_price={elem.old_price} />
        })}
        </div>
    </div>
  )
}

export default New_collection