import React, { useState } from 'react'
import './Navbar.css'

import logo from '../assest/logo.png'
import cart_icon from '../assest/cart_icon.png'
import { Link} from 'react-router-dom'
const Navbar = () => {
    const [menu, setmenu] = useState("Shop");
  return (
    <div className='nav'>

        <div className="nav_left">
            <img src={logo} alt="" />
            <p>kalki</p>
        </div>

        <ul className="nav_mid">
            <li onClick={()=>{setmenu("Shop")}}> <Link to='/' style={{textDecoration:'none', color:'black'}}>Shop </Link>  {menu==="Shop"? <hr/> : <></> }</li>
            <li onClick={()=>{setmenu("Men")}}><Link to='/mens' style={{textDecoration:'none', color:'black'}}>Men </Link> {menu==="Men"? <hr/> : <></>}</li>
            <li onClick={()=>{setmenu("Women")}}><Link to='/womens' style={{textDecoration:'none',color:'black'}}>Women </Link> {menu==="Women"? <hr/> :<></> }</li>
            <li onClick={()=>{setmenu("Kids")}}><Link to='/kids' style={{textDecoration:'none',color:'black'}}>Kids </Link> {menu==="Kids"? <hr/> : <></>}</li>
        </ul>

        <div className="nav_right">
          <Link to='/login'><button>Login</button> </Link>
            
            <Link to='/cart'><img src={cart_icon} alt=""   /></Link>
             <p>0</p>
        </div>
       
    </div>
  )
}

export default Navbar