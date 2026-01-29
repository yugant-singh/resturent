import {Route, Routes} from 'react-router-dom'
import './app.scss'
import FullWeb from './components/FullWeb'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
const App = () => {
  return (
    <div className='app'>
     


      <Routes>
        <Route path='/' element={<FullWeb/>}/>
        <Route path='/menu' element={<Menu/>} />
        <Route path='/cart' element={<Cart/>} />
      </Routes>
    </div>
  )
}

export default App