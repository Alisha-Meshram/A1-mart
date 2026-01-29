
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'

import NavigationBar from './components/NavigationBar'
import { useContext, useState } from 'react'
import Wishlist from './pages/Wishlist'
import { wishContext } from './storage/Context'

function App() {

  const [cart,setCart] = useState([])

  const {wishList,addWishlist}=useContext(wishContext)

  console.log(cart,"this is app")


  function addCart(data){
    setCart([...cart,data])
  }

  function removeCart(id){
    const res = cart.filter((item)=>{
       return item.id !== id
    })

    setCart(res)
  }

  return (

    <>
    <NavigationBar cart={cart} />
    <Routes>
      <Route path='/' element={<Home setcart={addCart} addWishlist={addWishlist} />} />
      <Route path='/cart' element={<Cart removeCart={removeCart} cart={cart} setCart={setCart} />} />
     <Route path='wishlist' element={<Wishlist wishList={wishList}  />} />

    </Routes>
    </>
  )
}

export default App
