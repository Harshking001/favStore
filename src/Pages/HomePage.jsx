import { useState } from 'react'
import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import "./HomePage.css"
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer/Footer'

const HomePage = () => {

  const [categories, setCategories] = useState([
    {
      "category": "furniture",
      "class": "bi bi-house-gear"
    },
    {
      "category": "smart phones",
      "class": "bi bi-phone-fill"
    },
    {
      "category": "fashion",
      "class": "bi bi-star-fill"
    },
    {
      "category": "sport",
      "class": "bi bi-person-fill"
    },
    {
      "category": "food",
      "class": "bi bi-cup-fill"
    },
    {
      "category": "smart tv",
      "class": "bi bi-tv-fill"
    },
    {
      "category": "drinks",
      "class": "bi bi-house-gear"
    },
    {
      "category": "electronics",
      "class": "bi bi-speaker"
    }
  ])
  const navigate = useNavigate()
  const [offers, setOffers] = useState(
    [
      {
        "id": "40fednm-380hlu-2jlsa-bghj",
        "name": "sumsang galaxy s26",
        "description": "wwwwwwwwwwwwb yyyyy wwwwwwww sssssssss hhhhhhh",
        "images": ["/img (1).png","/img (1).png","/img (1).png","/img (1).png"],
        "price": "20000",
        "userID": "",
        "banner": "25% off",
      },
      {
        "id": "2d0psunmk7-380hlu-jkasio-wa-bghj",
        "name": "sumsang galaxy s26",
        "description": "Lorem ipsum, dolor sit amet consectetur adipisicing elit",
        "images": ["/img (2).png","/img (1).png","/img (1).png","/img (1).png"],
        "price": "20000",
        "userID": "",
        "banner": "25% off",
      },
      {
        "id": "2dqwiojs-sk7-380hlu-2jlsa-bghj",
        "name": "sumsang galaxy s26",
        "description": "Lorem ipsum, dolor sit amet consec",
        "images": ["/img (3).png","/img (1).png","/img (1).png","/img (1).png"],
        "price": "23000",
        "userID": "",
        "banner": "-25%",
      },
      {
        "id": "2d0psunmk7-380hlu-2jlsa-bghj",
        "name": "sumsang galaxy s26",
        "description": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumen",
        "images": ["/img (4).png","/img (1).png","/img (1).png","/img (1).png"],
        "price": "200",
        "userID": "",
        "banner": "40% off",
      }
    ]
  )
  const [trending, setTrendTrending] = useState(
      {
        "id": "40fednm-380hlu-2jlsa-bghj",
        "name": "sumsang galaxy s26",
        "about": "wwwwwwwwwwwwb yyyyy wwwwwwww sssssssss hhhhhhh",
        "images": ["/img (1).png","/img (1).png","/img (1).png","/img (1).png"],
        "price": "20000",
        "userID": "",
        "banner": "25% off",
      }
  )

  return (
    <div id="homepage">
      <Header />
      <Hero />

      <div id="categories">
        <div className="categories">
          <h3><i className="bi-circle"></i> Filter categories</h3>
        <div className="categories-container">
            {categories.map((category,i)=>(
            <div className="category" key={i} onClick={()=>{
              navigate(`/shop/c/${category.category}`)
            }}>
              <i className={category.class}></i>
              <h5>{category.category}</h5>
            </div>
            ))}
        </div>
        </div>
      </div>

      <div id="offers">
        <h3>Popular products:</h3>
        <div className="offers">
          {offers.map((offer,i)=>(
          <div key={i} className="offer">
          <div className="fill" onClick={()=>{
            navigate(`/shop/${offer.id}`)
          }}></div>
            <div className="banner">
              {offer.banner}
            </div>
            <img src={offer.images[0]} alt="offer" onClick={()=>{
            navigate(`/shop/${offer.id}`)
          }}/>
            <h4 onClick={()=>{
            navigate(`/shop/${offer.id}`)
          }}>{offer.name}</h4>
            <p onClick={()=>{
            navigate(`/shop/${offer.id}`)
          }}>{offer.description}</p>
            <h4 className="price">ksh{offer.price}</h4>
            <div className="button add">add <i className="bi-cart3"></i><div className="cover"></div></div>
            <div className="ratting">
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-half"></i>
            </div>
          </div>
          ))}
        <Link to="/shop" className="link more">more offers</Link>
        </div>
      </div>

      <div className="popular-products">
        <div className="products">
          <h3><i className="bi-circle"></i> Best deal off</h3>
            <div className="product">
              <div id="product">
                <div className="ratting">
                  <i className="bi-star-fill"></i>
                  <i className="bi-star-fill"></i>
                  <i className="bi-star-fill"></i>
                  <i className="bi-star-fill"></i>
                  <i className="bi-star-half"></i>
                  4.5
                </div>
                <h3>{trending.name}</h3>
                <h4 className="price">ksh{trending.price}</h4>
                <Link to={`/shop/${trending.id}`} className="button shop link">shop now <div className="cover"></div></Link>
              </div>
              <img src={trending.images[0]} alt="product" />
            </div>
        </div>
        {/* <Link className="more link">see more<i className="bi-arrow-right"></i></Link> */}
      </div>

      <div className="ad">
        <div className="ad-banner">ad</div>
      </div>

      <Footer/>
    </div>
  )
}

export default HomePage
