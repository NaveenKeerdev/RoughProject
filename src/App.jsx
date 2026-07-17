import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './Pages/Home'
import Product from './Pages/Product'
import Collection from "./Pages/Collection";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Cart from "./Pages/Cart";
import Login from './Pages/Login'
import Placeorder from './Pages/Placeorder'
import Orders from './Pages/Orders'
import Navbar from "./Components/Navbar"

const App
 = () => {
  return (
    <div className='px-3 px-sm-4 px-md-5 px-lg-5'>

      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}  />
        <Route path='/collection' element={<Collection/>} />
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>} />
        <Route path='/product/:productId' element={<Product/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route  path='/login' element={<Login/>}/>
        <Route path='/place-order'element={<Placeorder/>}/>
        <Route path='/orders' element={<Orders/>}/>
      </Routes>

    </div>
  )
}

export default App
