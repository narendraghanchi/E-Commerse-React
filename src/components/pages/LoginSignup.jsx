import React from 'react'
import '../CSS/LoginSignuo.css'
const LoginSignup = () => {
  return (
    <div className='login_page'>

      <div className="login_con">
        <h3>Sign Up</h3>

        <div className="input">
         <input type="text"  placeholder='Enter Name' required/>
         <input type="email" placeholder='Enter Email' required/> 
         <input type="password" placeholder='Enter Password' required />

        </div>
        <div className="btn">
              <button>Continue</button>
         </div>
        <div className="pp"> <p>Already have an account? </p>
        <h5>Click here</h5>
        </div>
        
        
          <div className="cheackbox">
             <input type="checkbox" name="" id="" />
             <p>I agree With All The Terms of use & Privacy policy</p>
            
          </div>
       
      </div>
       </div>
  )
}

export default LoginSignup