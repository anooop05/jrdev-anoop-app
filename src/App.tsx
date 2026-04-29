import './App.css'
import Hero from './components/Hero'
import Cart from './components/Cart'
import Explore from './components/Explore'
import LoginPage from './components/login'
import { Routes, Route } from 'react-router-dom'


function App() {

  return (

    <Routes>
      <Route path='/' element={<Hero />}></Route>
      <Route path='/explore' element={<Explore />}></Route>
      <Route path='/cart' element={<Cart />}></Route>
      <Route path='/login' element={<LoginPage/>}></Route>
    </Routes>



  )
}

export default App
