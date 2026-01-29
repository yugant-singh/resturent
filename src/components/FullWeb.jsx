import React from 'react'
import './fullweb.scss'
import Navbar  from './Navbar'
import Hero from './Hero'
import Footer from './Footer'
const FullWeb = () => {
  return (
    <div className='main'>
      <Navbar/>
      <Hero/>
      <Footer/>
    </div>
  )
}

export default FullWeb