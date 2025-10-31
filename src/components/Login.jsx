import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
let Navigate=useNavigate();

    let handelNavigate = () =>{
      Navigate("/products")
    }
  return (

  
    <div>
   <h1>Login</h1>

   <button onClick={handelNavigate}>Clickme</button>
    </div>
  )
}

export default Login
