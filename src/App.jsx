import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import ProfilePage from './Pages/ProfilePage'
import ShopPage from './Pages/ShopPage'
import Navbar from './components/Navbar/Navbar'
import ProductPage from './Pages/ProductPage'
import { useState } from 'react'
import LoginPage from './Pages/LoginPage'
import Activities from './Pages/Activities'
import Cart from './Pages/Cart'

const App = () => {
  const [isLogged, setIsLogged] = useState(false);
  return (
    <Routes>
      <Route element={<Navbar/>}>
        <Route element={<HomePage />} path="/" exact />
        <Route element={<ShopPage />} path="shop" />
        <Route element={<ShopPage />} path="shop/c/:Filter" />
      </Route>

      <Route element={<ProfilePage />} path="/profile" />
      <Route element={isLogged ? <Activities /> : <Navigate replace to="/login" />} path="/activities" />
      <Route element={isLogged ? <ProfilePage /> : <Navigate replace to="/login" />} path="/profile/:profileID" />
      <Route element={<ProductPage />} path="/shop/:productID" />
      <Route element={isLogged ? <Navigate replace to="/profile" /> : <LoginPage />} path="/login" />
      <Route element={isLogged ? <Cart/> : <Navigate replace to="/login" />} path="/cart" />
    </Routes>
  )
}

export default App
