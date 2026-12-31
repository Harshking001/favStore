import { Link, useNavigate, useParams } from "react-router-dom"
import "./ProfilePage.css"
import Footer from "../components/Footer/Footer"
import Navbar from "../components/Navbar/Navbar"
import { useState } from "react"

const ProfilePage = () => {
  const [login, setLogin] = useState(false);
  const {profileID} = useParams();
  const [products, setProducts] = useState([
          {
              "productID": "we209303jknml1-290801-1",
              "name": "Sumsang galaxy s26",
              "description": "Sumsang ram 12GB rom 254GB",
              "type": [],
              "price": 20290,
              "ratting": "5",
              "images": ["/img (5).png"]
          },
          {
              "productID": "w12099303jknml1-290801-1",
              "name": "Sumsang galaxy s26",
              "description": "Sumsang ram 12GB rom 254GB",
              "type": [],
              "price": 20290,
              "ratting": "5",
              "images": ["/hero.png"]
          },
          {
              "productID": "we209303j239298-290801-1",
              "name": "Sumsang galaxy s26",
              "description": "Sumsang ram 12GB rom 254GB",
              "type": [],
              "price": 20290,
              "ratting": "5",
              "images": ["/img (6).png"]
          },
          {
              "productID": "093jk9303jknml1-290801-1",
              "name": "Sumsang galaxy s26",
              "description": "Sumsang ram 12GB rom 254GB",
              "type": [],
              "price": 20290,
              "ratting": "5",
              "images": ["/img (4).png"]
          }
  ])
  const navigate = useNavigate();
  const [item, setItem] = useState();
  const [account, setAccount] = useState(
    {
      "id": "90-wo89-wiji-0w2u-guj-uyuih",
      "name": "my business",
      "about": "esciunt, aut alias facilis unde consectetur amet omnis vel nostrum veritatis atque. Magnam, obcaecati harum.",
      "dealsWith": "Fashion",
      "profile": "/img (2).png",
      "open": "open monday to friday",
      "located": "",
      "ratting": "",
    }
  )
  return (
    <div id="ProfilePage">
      <div id="profile-header">
        <div className="header">
          <div className="about">
            <h3>profile</h3>
          </div>
          <div className="contacts">
            <i className="bi-activity"></i>
            <i className="bi-bell-fill"></i>
          </div>
        </div>
      </div>

      <div id="profile-container">
        <div id="profile">
          <div className="profile">
            <img src={"/img (6).png"} alt="profile" />
            <div className="username">
              <h1>{login && account? account.name : "My FavStore"}</h1>
              <h3>{login && account? account.dealsWith : "Shop ur Favorite"}</h3>
            </div>
          </div>

          <div className="contacts">
              <a href="/">
                <i className="bi-whatsapp"></i>
              </a>
          </div>

          <div className="about">
            <p>
              {account ? account.about : "Lorem dolor sit amet consectetur adipisicing elit. Necessitatibus magnam praesentium, libero placeat reprehenderit, eaque nesciunt, aut alias facilis unde consectetur amet omnis vel nostrum veritatis atque. Magnam, obcaecati harum."}
            </p>
          </div>

          <div className="ratting">
            <i className="bi-star-fill"></i>
            <i className="bi-star-fill"></i>
            <i className="bi-star-fill"></i>
            <i className="bi-star-fill"></i>
            <i className="bi-star-half"></i>
            <h4>4.5</h4>
          </div>
        </div>

        <div className="buttons">
          <div className="button">withdraw</div>
          <div className="button deposit">deposit</div>
        </div>

      </div>


      {login ?
      <div className="heading">
        <h3>Products <span>({products.length == 1 ? "1 item" : products.length == 0 ? "no items here" : products.length+" items"})</span></h3>
      </div>: ""}

      {login ?
      <div id="products">
          <div className="products">
          {products.map((product, index)=>(
            <div className="product" key={index} >
                <div className="ratting">
                    <i className="bi-star-fill"></i>
                    <i className="bi-star-fill"></i>
                    <i className="bi-star-fill"></i>
                    <i className="bi-star-fill"></i>
                    <i className="bi-star-half"></i>
                </div>
                <img src={product.images} alt="product" onClick={()=>{
                  navigate(`/shop/${product.productID}`)
                }}/>
                <i className="bi bi-bookmark"></i>
                <h4 onClick={()=>{
                  navigate(`/shop/${product.productID}`)
                }}>{product?.name}</h4>
                <p onClick={()=>{
                  navigate(`/shop/${product.productID}`)
                }}>{product.description}</p>
                <h5 className="price">ksh{product.price}</h5>
                <div className="add button" onClick={()=>{setItem(index)}}>
                    Edit<i className="bi bi-cart3"></i>
                    <div className="cover"></div>
                </div>
            </div>
            ))}
        </div>
      </div>
      :
      <div className="account">
        <div className="create-account">
          <h4>Lorem ipsum dolor sit amet.</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium suscipit libero, incidunt, nulla!</p>
          <Link to="/login" className="button link">
            login
          </Link>
        </div>
      </div>
      }
      
      {products.length == 0 ?
      <div id="no-products">
        <div className="no-products">
          <h3>No Products Yet</h3>
          <p>Create your first product that will reach more customers.</p>
          <div className="button">create</div>
        </div>
      </div>: ""}
      {item ?
      <div className="popup">
        <div id="popup">
          <h3>Edit item</h3>
          <input type="text" placeholder="Edit item name" value={products[item].name} />
          <textarea type="text" placeholder="Edit item description" value={products[item].description} />
          <input type="number" placeholder="Edit item price in ksh" value={products[item].price} />
          <div className="buttons">
            <div className="button cancel" onClick={()=>{setItem("")}}>cancel</div>
            <div className="button confirm">Edit</div>
          </div>
        </div>
      </div>: ""}
      <Footer />
    </div>
  )
}

export default ProfilePage