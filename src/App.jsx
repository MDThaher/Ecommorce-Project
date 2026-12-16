import { Route, Routes } from 'react-router'
import './App.css'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/order/OrdersPage'
import { TrackingPage } from './pages/tracking/TrackingPage'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const cartItemsDetails = async () =>{
      const response = await axios.get("http://localhost:8080/cartitems/details");
      setCart(response.data);
    }
    cartItemsDetails();
    
  }, []);

  return (
    <>
    <Routes>
      <Route index element={<HomePage cart={cart} />}/>
      <Route path='checkout' element={<CheckoutPage cart={cart}/>}/>
      <Route path='orders' element={<OrdersPage cart={cart}/>}/>
      <Route path='tracking' element={<TrackingPage cart={cart}/>}/>
    </Routes>
    
    </>
  )
}

export default App
