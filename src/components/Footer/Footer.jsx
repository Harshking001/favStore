import { NavLink } from "react-router-dom"
import "./Footer.css"

const Footer = () => {
  return (
    <footer>
      <div className="footer">
        
        <div className="text">
            <h3>My FavStore MTP <i className="bi bi-cart3-fill"></i></h3>
            <p>Shop ur favorite😍</p>
        </div>

        <div className="links">
            <h3>Quick links</h3>
            <div id="links">
                <NavLink to="/" className={({isActive})=>{
                    return isActive ? "link active" : "link"
                }}>Home</NavLink>
                <NavLink to="/shop" className={({isActive})=>{
                    return isActive ? "link active" : "link"
                }}>Shop</NavLink>
                <NavLink to="/activities" className={({isActive})=>{
                    return isActive ? "link active" : "link"
                }}>Activities</NavLink>
                <NavLink to="/cart" className={({isActive})=>{
                    return isActive ? "link active" : "link"
                }}>Cart</NavLink>
                <NavLink to="/profile" className={({isActive})=>{
                    return isActive ? "link active" : "link"
                }}>Profile</NavLink>
            </div>
        </div>

        <div className="follow">
            <h3>Follow us</h3>
            <div id="follow-links">
                <i className="bi bi-facebook">f</i>
                <i className="bi bi-instagram">i</i>
                <i className="bi bi-tiktok">t</i>
            </div>
        </div>

      </div>
      
      <div id="footer">@2027. My favorite store MTP. Shop ur favorite at ur favorite price</div>
    </footer>
  )
}

export default Footer