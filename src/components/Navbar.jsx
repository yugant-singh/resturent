import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='nav'>
      <h4>Tasty Bites</h4>
      <div className="link">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </div>
  )
}

export default Navbar