import { Link } from "react-router-dom"
import "./Hero.css"
import gsap, { ScrollTrigger } from "gsap/all"
import { useGSAP } from "@gsap/react"
import { useState } from "react"
gsap.registerPlugin(ScrollTrigger)
const Hero = () => {

    useGSAP(()=>{
        gsap.to(".hero",{
            yPercent: -100,
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                scrub: true,
                pin: "#homepage"
            }
        })
    },[])

    const [offer, setOffer] = useState(
        {
            "id": "we80-79801-2910-8291-112",
            "title": "Black november with 50% off.",
            "about": "Dont miss this new black november offer just for your.",
            "price": "19999",
            "banner": "50% off",
            "imgs": ["./img (1).png", "./img (2).png"] 
        }
    )
  return (
    <section id="hero">

        <div className="hero">
            <img src="/hero.png" alt="image" />
            <h1>Shop smarter with up to 50% off</h1>
            <p>Shop smarter save upto 50%.Enjoy best discounts.</p>
            <Link to="/shop/" className="link button">
                Shop now
                <div className="cover"></div>
            </Link>
        </div>

        <div className="hero-offer">
            <img src={offer.imgs[0]} alt="image" />
            <h1>{offer.title}</h1>
            <p>{offer.about}</p>
            <h3 className="price">ksh{offer.price}</h3>
            <div className="rating">
                <i className="bi-star-fill"></i>
                <i className="bi-star-fill"></i>
                <i className="bi-star-fill"></i>
                <i className="bi-star-fill"></i>
                <i className="bi-star-fill"></i>
            </div>
            <div className="hero-banner">
                {offer.banner}
            </div>
            <Link to={`/shop/${offer.id}`} className="link button">
                Shop now
                <div className="cover"></div>
            </Link>
        </div>

        <div className="index">
            <div className="dot"></div>
        </div>
    </section>
  )
}

export default Hero
