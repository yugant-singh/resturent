import React from 'react'
import { useNavigate } from 'react-router-dom'

const Button = () => {
 const navigate  =  useNavigate();
  return (
    <button onClick={()=>{
      navigate("/menu");
    }}>Explore Menu</button>
  )
}

export default Button