import React from 'react'
import './Footer.css'
import shop_img from '../assest/logo_big.png'
import insta from '../assest/instagram_icon.png'
import pin from '../assest/pintester_icon.png'
import whats from '../assest/whatsapp_icon.png'
const Footer = () => {
  return (
    <div className='footer'>

        <div className="webname">
            <img src={shop_img} alt="" />
            <h3>Bandhu</h3>
        </div>

       
            <ul className='nav_foot_ul'>
                <li>Company</li>
                <li>Products</li>
                <li>Office</li>
                <li>About </li>
                <li>Contect</li>
            </ul>
       

        <div className="social_icon">
            <img src={insta} alt="" />
            <img src={pin} alt="" />
            <img src={whats} alt="" />
        </div>

        <p>Copyright free @ 2026-27</p>
        
    </div>
  )
}

export default Footer