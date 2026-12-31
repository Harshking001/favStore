import { Link } from "react-router-dom"
import "./Header.css"
import { useState } from "react"

const Header = () => {
  const [login,setLogin] = useState("true")
  return (
      <header>
        <h3>shop smarter</h3>
        
        <div className="links">
          <Link to="/shop" className="link button">
              Shop
              <div className="cover"></div>
          </Link>

          {login ?
           <Link to="/profile" className="link button profile">
              profile
          </Link>
          :
          <Link to="/login" className="button login-button link">
              login
              <div className="cover"></div>
          </Link>}
        </div>
      </header>
  )
}

export default Header
