import React from 'react'
import Hero from '../Hero/Hero'
import Popular from '../Popular/Popular'
import Offer from '../Offers/Offer'
import New_collection from '../New_collection/New_collection'
import Newslatter from '../Newsletter/Newslatter'
const Shop = () => {
  return (
    <div>
      <Hero />

      <Popular/>
      <Offer />
      <New_collection />
      <Newslatter />

    </div>
  )
}

export default Shop