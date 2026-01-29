import React from 'react'
import menuData from '../data/menuData'
import './menu.scss'
const Menu = () => {

  const Card = ({ name, id, category, price, rating, isVage, spiceLevel, image}) => {

   
    
    
    return(
      
    <div className="menu-card">

<div className="img">
  <img src={image} alt="" />
</div>
<h4>{name}</h4>
<h4>{category}</h4>
<h4>{price}</h4>
<h4>{spiceLevel}</h4>
<h4>{isVage?"Vagiterian":"Novagetrin"}</h4>
<p>{rating}</p>

  
    </div>

    )
  }

  console.log(menuData);


  return (
    <div className='menu'>

      {menuData.map((menu,id) => {
        return <Card  key={menu.id} {...menu}  />
      })}

    </div>
  )
}

export default Menu