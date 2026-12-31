import "./Cart.css"
import { useState } from 'react'
import Footer from '../components/Footer/Footer'
import { useNavigate } from "react-router-dom"
import { useGSAP } from "@gsap/react"
import gsap from "gsap/all"

const Cart = () => {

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

    const [orders,setOrders] =useState(
        [
        {
            "productID": "we209303jknml1-290801-1",
            "name": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "image": "/img (6).png",
            "done": true,
            "onProgress" : false
        },
        {
            "productID": "we209303jknml1-290801-1",
            "name": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "image": "/img (4).png",
            "done": false,
            "onProgress" : true
        },
        {
            "productID": "we209303jknml1-290801-1",
            "name": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "image": "/img (2).png",
            "done": false,
            "onProgress" : false
        },
        {
            "productID": "we209303jknml1-290801-1",
            "name": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "image": "/img (1).png",
            "done": true,
            "onProgress" : false
        }
    ]
    )

    const [order,setOrder] = useState()

    const navigate = useNavigate()

    useGSAP(()=>{
          {order ? gsap.from("#popup",{
              scale: 0,
              duration: 0.5,
              ease: "expo",
          }): ""}
      },[order])

  return (
    <div id="cartPage">
        <div id="search">
            <div className="search">
                <i className="bi-search"></i>
                <i className="fa-sharp fa-solid fa-magnifying-glass"></i>
                <input type="search" placeholder="Search..."/>
            </div>
        </div>

        <div className="heading">
            <h3>Your Cart <span>({products.length+" items"})</span></h3>
        </div>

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
                    <div className="add button" onClick={()=>{
                        setOrder(
                            {
                                "id": product.productID,
                                "orderedBy": "",
                                "name": product.name,
                                "description": product.description,
                                "img": product.images[0],
                                "phone": "",
                            }
                        )
                    }}>
                        order now<i className="bi bi-cart3"></i>
                        <div className="cover"></div>
                    </div>
                </div>
                ))}
            </div>
        </div>

        <div className="heading">
            <h3>Orders <span>({products.length} orders) <div className="dot">.</div></span></h3>
        </div>

        <div id="products">
        <div className="products">
            {orders.map((order, index)=>(

                order.done ?
                <div className="product" key={index} >
                <img src={order.image} alt="product" onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}/>
                <i className="bi bi-bookmark"></i>
                <h4 onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order?.name}</h4>
                <p onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order.description}</p>
                <h5 className="price">ksh{order.price}</h5>

                <div className="button cancel">
                    cancel
                </div>
            </div>: ""
            ))}

            {orders.map((order, index)=>(

                order.onProgress ?
                <div className="product" key={index} >
                <img src={order.image} alt="product" onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}/>
                <i className="bi bi-bookmark"></i>
                <h4 onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order?.name}</h4>
                <p onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order.description}</p>
                <h5 className="price">ksh{order.price}</h5>

                <div className="button onProgress">
                    working on it
                </div>

            </div>: ""
            ))}

            {orders.map((order, index)=>(

                order.done ?
                <div className="product" key={index} >
                <img src={order.image} alt="product" onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}/>
                <i className="bi bi-bookmark"></i>
                <h4 onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order?.name}</h4>
                <p onClick={()=>{
                  navigate(`/shop/${order.productID}`)
                }}>{order.description}</p>
                <h5 className="price">ksh{order.price}</h5>

                <div className="button done">
                    done
                </div>
            </div>: ""
            ))}
            
        </div>
        </div>

        <Footer />
        
        {order ?
        <div className="popup">
            <div id="popup">
                <h3>Place an order</h3>
                <input type="number" placeholder="enter amount of items"/>
 
                <div className="checkbox">
                    <input type="checkbox" name="phone" />
                    <p name="phone"></p>
                </div>

                <div className="buttons">
                    <div className="button cancel" onClick={()=>setOrder("")}>cancel</div>
                    <div className="button confirm">order now</div>
                </div>
            </div>
        </div>
        : ""}
    </div>
  )
}

export default Cart
