import { useEffect, useState } from 'react'
import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import "./HomePage.css"
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer/Footer'
import { supabase } from '../../../social/src/lib/supabaseClient'

const HomePage = () => {

  const [categories, setCategories] = useState([
  { "category": "furniture", "class": "bi bi-house-gear" },
  { "category": "smart phones", "class": "bi bi-phone-fill" },
  { "category": "fashion", "class": "bi bi-bag-heart" },
  { "category": "sports", "class": "bi bi-dribbble" },
  { "category": "groceries", "class": "bi bi-basket" },
  { "category": "smart tv", "class": "bi bi-tv-fill" },
  { "category": "drinks", "class": "bi bi-cup-straw" },
  { "category": "electronics", "class": "bi bi-speaker-fill" },
  { "category": "beauty", "class": "bi bi-stars" },
  { "category": "baby products", "class": "bi bi-balloon-heart" },
  { "category": "home appliances", "class": "bi bi-plugin" },
  { "category": "automotive", "class": "bi bi-car-front-fill" },
  { "category": "computers", "class": "bi bi-laptop" },
  { "category": "shoes", "class": "bi bi-handbag" },
  { "category": "toys and games", "class": "bi bi-controller" },
  { "category": "health and wellness", "class": "bi bi-heart-pulse" },
])

  const navigate = useNavigate()
  const [offers, setOffers] = useState(
    [
      // {
      //     "created_at": "2027-01-01T06:20:03.04454+00:00",
      //     "name": "Water Dispenser",
      //     "description": "Sonar SR-A3 Hot & Normal Water Dispenser - Plastic - 300x290x840mm - Black plus 3 cups free gift",
      //     "images": [
      //         "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/4617523/1.jpg?8712",
      //         "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/4617523/2.jpg?8712",
      //         "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/4617523/5.jpg?3844"
      //     ],
      //     "price": 10000,
      //     "banner": "text",
      //     "category": [
      //         "dispenser"
      //     ],
      //     "offer": false,
      //     "items": 20,
      //     "items-remaining": 10,
      //     "id": "550e8400-e29b-41d4-a716-446655440000"
      // },
      // {
      //     "created_at": "2027-01-01T06:51:02.72826+00:00",
      //     "name": "Samsung Galaxy A07",
      //     "description": "Samsung Galaxy A07 4G, 6.7\", 64GB + 4GB RAM (Dual SIM), 5000mAh, Black (2YRs WRTY)",
      //     "images": [
      //         "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/45/4576523/1.jpg?6869",
      //         "https://ke.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/45/4576523/2.jpg?6869",
      //         "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/45/4576523/5.jpg?6869"
      //     ],
      //     "price": 18500,
      //     "banner": "text",
      //     "category": [
      //         "smartphone",
      //         "sumsang",
      //         "a07"
      //     ],
      //     "offer": false,
      //     "items": 20,
      //     "items-remaining": 10,
      //     "id": "4c03a342-e161-41a4-a827-0472a09841de"
      // }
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

  useEffect(()=>{
    async function get_products(){
          const {data, error} = await supabase
          .from("products")
          .select("*")
          .eq("offer", true);
    
          if(data){
            setOffers(data);
          }
        }

        get_products()
  },[])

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

            {/* <div className="ratting">
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-fill"></i>
              <i className="bi-star-half"></i>
            </div> */}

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
