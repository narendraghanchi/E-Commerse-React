import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Shop from './components/pages/Shop'
import Product from './components/pages/Product'
import Cart from './components/pages/Cart'
import ShopCategory from './components/pages/ShopCategory'
import LoginSign from './components/pages/LoginSignup'
import Footer from './components/Footer/Footer'
import men_banner from './components/assest/banner_mens.png'
import women_banner from './components/assest/banner_women.png'
import kids_banner from  './components/assest/banner_kids.png'

const App = () => {
  return (
    <div>

       

        <BrowserRouter>
             <Navbar/>
             
             <Routes>
              <Route path='/'  element={<Shop />}   />   
              <Route path='/mens'  element={<ShopCategory banner={men_banner} category="men" />}   />  
              <Route path='/womens'  element={<ShopCategory banner={women_banner} category="women" />}   />  
              <Route path='/kids'  element={<ShopCategory banner={kids_banner} category="kid" />}   />  
              <Route path='/product'  element={<Product />}   >  
                      <Route path=':productid'  element={<Product />}   />  
                      
           
              </Route>   

                  <Route path='/cart'  element={<Cart />}   />   
                  <Route path='/login'  element={<LoginSign />}   />                                                                                                                                                                                     
             </Routes>

               <Footer />
    </BrowserRouter>


    </div>
  )
}

export default App