import React from 'react'
import './Hero.css'
import hand_icon from '../assest/hand_icon.png'
import arrow from '../assest/arrow.png'
import hero_img from '../assest/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero_left">
        <h4>NEW ARRIVALS ONLY</h4>
        <div className="hero_left_duo">
          <h2>New</h2>
          <img src={hand_icon} alt="" />
        </div>
        <h2>collections</h2>
        <h2>for everyone</h2>
        
        <div className="hero_left_foot">
          <button>Latest Collection <img src={arrow} alt="" /></button>
        </div>
      </div>

      <div className="hero_right">
        <img src=
        {hero_img} alt="" />
      </div>
      
      
    </div>
  )
}

export default Hero