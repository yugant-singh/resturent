import { Route, Router, Routes } from 'react-router-dom'
import './app.scss'


import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
const App = () => {
  return (
  
      <div className='app'>

        <Navbar />
        <div className='main'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/menu' element={<Menu />} />
            <Route path='/cart' element={<Cart />} />
          </Routes>
        </div>
        <Footer />

      </div>
   

  )
}

export default App