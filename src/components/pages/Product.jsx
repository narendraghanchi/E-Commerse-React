import React , {useContext} from 'react'
import {ShopContext} from '../Context/ShopContext'
import {useParams} from 'react-router-dom'
import Breadcum from '../Product/Breadcum';
import Footer from '../Footer/Footer'
import Productdisplay from '../Product/Productdisplay';
import Discreption from '../Discreption_product/Discreption';
import Related_product from '../Related_product/Related_product';

const Product = () => {

 const {all_product} = useContext(ShopContext);

 const {productid}=useParams();

 const product =all_product.find((e)=>{
 return e.id===Number(productid)
 }) ;




  return (
    <div className='product'>
        <div className="bred">
          <Breadcum product={product} />

          <Productdisplay product={product} />

          <Discreption />

          <Related_product />
          <Footer/>

          
        </div>


       





        

        
          
    </div>
  )
}

export default Product