import React from 'react'
import './item.scss'
const MenuCard = (props) => {
 
    console.log(props);
    
   
    
  return (
    <div className='item' >
        <img src={props.image} alt="" />
        <h2>{props.name}</h2>
        <h4>{props.category}</h4>
        <p>{props.description}</p>
        <p>{props.isVeg?"vegiteriyan":"Non-vegiteriyan"}</p>
        
       
        
    </div>
  )
}

export default MenuCard