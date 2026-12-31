import { Link, useParams } from "react-router-dom"
import "./ProductPage.css"
import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import Footer from "../components/Footer/Footer";

const ProductPage = () => {
    const { productID } = useParams();
    const [ product, setProduct] = useState (
      {
        "productID": "we209303jknml1-290801-1",
        "title": "Sumsang galaxy s26",
        "description": "Sumsang ram 12GB rom 254GB",
        "type": [],
        "price": 20290,
        "ratting": "5",
        "images": ["/img (5).png","/img (1).png","/img (2).png","/img (3).png","/img (4).png"],
        // "color": "radial-gradient(rgb(99, 137, 146), rgb(1, 21, 22))"
      }
    )
    const [image, setImage]= useState(product?.images[0])

    useGSAP(()=>{
      gsap.from(".img", {
        opacity: 0,
        yPercent: -100,
        duration: 0.5,
        ease: "expo.out",
      })

      gsap.to(".selected",{
        y: "-10px",
      })

      gsap.to(".select",{
        y: "10px"
      })
    },[image])
  return (
    <>
      <div id="shop">
        <div className="shop">
          <div className="img" style={{background: product?.color}}>
            <div className="ratting">
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-half"></i>
              <i className="bi-star"></i>
            </div>
            <h4>{product.title}</h4>
            <img src={image} alt="product" />
          </div>
          <p>{product.description}</p>
          <h5>ksh{product.price}</h5>

          <div className="buttons">
            <Link className="button link add" to="/cart">
              Add to Cart <i className="bi-cart3"></i>
              <div className="cover"></div>
            </Link>

            <div className="button order">Order Now</div>
          </div>
          <div className="products">
            {product.images.map((img, i)=>(
              <img src={img} alt="image" key={i} className={img == image ? "selected" : "select"} onClick={(()=>{
                setImage(product.images[i])
              })}/>
            ))}
          </div>
        </div>

        <div className="profile">
          <img src="/img (1).png" alt="profile" />
          <div className="about">
            <h4>username</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, voluptatum.</p>
          </div>
        <div className="button">view profile</div>
        </div>

        <div className="ad">
          <div className="ad-banner">ad</div>
        </div>
      </div>
      
      <Footer/>
      </>
    )
    }

export default ProductPage