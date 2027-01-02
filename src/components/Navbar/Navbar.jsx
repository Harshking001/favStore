import { NavLink, Outlet } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  return (
    <>
        <nav>
            
            <NavLink className={({isActive})=>{return isActive ? "active-link link" : "link"}} to="/">
                <i className="bi bi-house-fill"></i>
                <p>home</p>
            </NavLink>

            <NavLink className={({isActive})=>{return isActive ? "active-link link" : "link"}} to="/shop">
                <i className=" bi bi-cart-fill"></i>
                <p>shop</p>
            </NavLink>

            {/* <NavLink className={({isActive})=>{return isActive ? "active-link link" : "link"}} to="/cart">
                <i className=" bi bi-cart-fill"></i>
                <p>cart</p>
            </NavLink> */}

            <NavLink className={({isActive})=>{return isActive ? "active-link link" : "link"}} to="/profile">
                <i className="bi bi-person-circle"></i>
                <p>profile</p>
            </NavLink>

        </nav>

        <Outlet />
    </>
  )
}

export default Navbar
