import { Route, Routes } from 'react-router'
import './App.css'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/cartitems/details").then((res) => {
      setCart(res.data);
    });
  }, []);

  return (
    <>
    <Routes>
      <Route index element={<HomePage cart={cart} />}/>
      <Route path='checkout' element={<CheckoutPage cart={cart}/>}/>
      <Route path='orders' element={<OrdersPage/>}/>
      <Route path='tracking' element={<TrackingPage/>}/>
    </Routes>
    
    </>
  )
}

export default App
