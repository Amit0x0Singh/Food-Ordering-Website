
import Navbar from './component/navbar/navbar.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home/home.jsx'
import PlaceOrder from './pages/placeorder/placeorder.jsx'
import Cart from './pages/cart/cart.jsx'
import Footer from './component/footer/footer.jsx'
import { useState } from 'react'
import LoginPopup from './component/loginpopup/loginpopup.jsx'


const App = () => {

  const [loginShow, setLoginShow] = useState(false)

  return (
    <>
      {loginShow ? <LoginPopup setLoginShow={setLoginShow} /> : <></>}
      <div className='app'>
        <Navbar setLoginShow={setLoginShow} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App
