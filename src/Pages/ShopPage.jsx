import { useState } from "react"
import "./ShopPage.css"
import { useNavigate, useParams } from "react-router-dom"
import Footer from "../components/Footer/Footer"

const ShopPage = () => {
    const [products, setProducts] = useState([
        {
            "productID": "we209303jknml1-290801-1",
            "title": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/img (5).png"]
        },
        {
            "productID": "w12099303jknml1-290801-1",
            "title": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/hero.png"]
        },
        {
            "productID": "we209303j239298-290801-1",
            "title": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/img (6).png"]
        },
        {
            "productID": "093jk9303jknml1-290801-1",
            "title": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/img (4).png"]
        },
        {
            "productID": "we90-0392-209303jknml1-290801-1",
            "title": "Mountain bike",
            "description": "Mountiain cliber hishk ashjs ashjj7 2379km",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/img (3).png"]
        },
        {
            "productID": "28oqw-we209303jknml1-290801-1",
            "title": "Sumsang galaxy s26",
            "description": "Sumsang ram 12GB rom 254GB",
            "type": [],
            "price": 20290,
            "ratting": "5",
            "images": ["/img (1).png"]
        }
    ])

    const {Filter} = useParams()
    const [filter, setFilter] = useState(
      ["sports shoes", "smart phone", "sumsang","iPhone","fashion","sports shoes", "smart phone", "sumsang","iPhone","fashion"]
    )

    const [filterC, setFilterC] = useState(
      {
        "phones": ["iPhone","sumsung galaxy", "tecno", "item","ifinix","villaon","vivo", "neon ray"],
        "fashion": ["nike","adidas"],
        "furniture": ["bed sitter", "chairs","sofa set","double daker"],
        "electronics": ["radios", "fridge","fans","smart tvs","incubators"]
      }
    )
    const [filtered, setFiltered] = useState(Filter)
    const navigate = useNavigate()
  return (
    <>
      <div id="header">
        <div className="header">
          <i className="bi-bookmark"></i>
          <h3>shop smart</h3>
          <i className="bi-filter"></i>
        </div>
      </div>

      <div id="search">
        <div className="search">
          <i className="bi-search"></i>
          <i className="fa-sharp fa-solid fa-magnifying-glass"></i>
          <input type="search" placeholder="Search..."/>
        </div>
      </div>

      <div id="filter">
        <div className="filter">
          <h3>{Filter ? "Filter" : "Categories"}</h3>
          {filtered ? <div className="filtered" onClick={()=>{
            setFiltered("")
          }}>{filtered}</div> : ""}
          <div className="filter-items">
            {Filter ?
            filterC?.furniture.map((item,i)=>(
              <div key={i} className={item == filtered ? "item selected" : "item"} onClick={()=>{
                setFiltered(item)
              }}>{item == filtered ? "" : item}</div>
            ))
            : 
            filter.map((item,i)=>(
              <div key={i} className={item == filtered ? "item selected" : "item"} onClick={()=>{
                setFiltered(item)
              }}>{item == filtered ? "" : item}</div>
            ))}
          </div>
        </div>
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
                }}>{product?.title}</h4>
                <p onClick={()=>{
                  navigate(`/shop/${product.productID}`)
                }}>{product.description}</p>
                <h5 className="price">ksh{product.price}</h5>
                <div className="add button">
                    add<i className="bi bi-cart3"></i>
                    <div className="cover"></div>
                </div>
            </div>

            ))}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default ShopPage
