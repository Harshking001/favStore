
import { Link, useParams, useNavigate } from "react-router-dom";
import "./ProductPage.css";
import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Footer from "../components/Footer/Footer";
import { supabase } from "../../../social/src/lib/supabaseClient";

// ========================================
// WHATSAPP ORDER SETTINGS
// ========================================

// Change this number whenever you want.
// Use your WhatsApp number, starting with 07 or 254.
const WHATSAPP_NUMBER = "0712345678";

// ========================================

const ProductPage = () => {
  const { productID } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [image, setImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productID)
        .maybeSingle();

      if (error) {
        setError(error.message);
      } else if (data) {
        setProduct(data);
        setImage(data.images?.[0] || "");
      } else {
        setError("Product not found.");
      }

      setLoading(false);
    }

    getProduct();
  }, [productID]);

  useGSAP(() => {
    if (!product) return;

    gsap.from(
      ".product-gallery, .product-details, .product-information, .seller-section",
      {
        y: 25,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [product]);

  // STOCK INFORMATION
  const totalItems = Number(product?.items ?? 0);
  const remainingItems = Number(
    product?.["items-remaining"] ?? 0
  );

  const inStock = remainingItems > 0;

  // FORMAT PRICE
  const price = Number(product?.price ?? 0);

  const formattedPrice = price.toLocaleString("en-KE");

  const orderTotal = price * quantity;

  const formattedTotal = orderTotal.toLocaleString("en-KE");

  // ========================================
  // ADD TO CART
  // ========================================

  const addToCart = () => {
    if (
      !product ||
      quantity < 1 ||
      quantity > remainingItems ||
      !inStock
    ) {
      return;
    }

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existing = cart.find(
      (item) => String(item.id) === String(product.id)
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images?.[0] || "",
        quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };

  // ========================================
  // BUY NOW THROUGH WHATSAPP
  // NO DATABASE STORAGE
  // ========================================

  const buyNow = () => {
    if (
      !product ||
      !inStock ||
      quantity < 1 ||
      quantity > remainingItems
    ) {
      return;
    }

    // Convert Kenyan number to international format.
    const whatsappNumber = WHATSAPP_NUMBER
      .replace(/\D/g, "")
      .replace(/^0/, "254");

    if (!/^254\d{9}$/.test(whatsappNumber)) {
      alert("Please check the WhatsApp number in ProductPage.jsx");
      return;
    }

    // Prepare order message.
    const message = `
Hello! I would like to place an order.

PRODUCT DETAILS
-------------------------
Product: ${product.title}
Product ID: ${product.id}
Category: ${product.category || "Product"}

ORDER DETAILS
-------------------------
Quantity: ${quantity}
Unit Price: KSh ${formattedPrice}
Total Amount: KSh ${formattedTotal}

Please confirm product availability and delivery details.

Thank you!
    `.trim();

    // Open WhatsApp with the order details.
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="product-loading">
        <div className="loader"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error || !product) {
    return (
      <div className="product-error">
        <i className="bi bi-exclamation-circle"></i>

        <h2>Product unavailable</h2>

        <p>{error || "This product could not be found."}</p>

        <Link to="/shop" className="button">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const images = Array.isArray(product.images)
    ? product.images
    : [];

  return (
    <>
      <main id="shop">

        {/* BREADCRUMB */}

        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right"></i>

          <Link to="/shop">Shop</Link>
          <i className="bi bi-chevron-right"></i>

          <span>{product.title}</span>
        </div>

        {/* PRODUCT LAYOUT */}

        <section className="product-layout">

          {/* PRODUCT GALLERY */}

          <div className="product-gallery">

            <div
              className="main-product-image"
              style={{
                background: product.color || "#f5f5f5",
              }}
            >
              {image ? (
                <img
                  className="main-img"
                  src={image}
                  alt={product.title}
                />
              ) : (
                <i className="bi bi-image"></i>
              )}

              <span className="image-count">
                <i className="bi bi-images"></i>
                {images.length} Photos
              </span>
            </div>

            <div className="thumbnail-list">

              {images.map((img, i) => (
                <button
                  key={i}
                  className={`thumbnail ${
                    image === img ? "active" : ""
                  }`}
                  onClick={() => setImage(img)}
                  aria-label={`View product image ${i + 1}`}
                  type="button"
                >
                  <img
                    src={img}
                    alt={`${product.title} ${i + 1}`}
                  />
                </button>
              ))}

            </div>

          </div>

          {/* PRODUCT DETAILS */}

          <div className="product-details">

            <span className="product-category">
              {product.category || "Product"}
            </span>

            <h1>{product.title}</h1>

            <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span>Customer reviews</span>
            </div>

            <div className="product-price">
              KSh {formattedPrice}
            </div>

            <p className="product-description">
              {product.description ||
                "No product description available."}
            </p>

            {/* STOCK */}

            <div
              className={`stock-status ${
                inStock ? "available" : "unavailable"
              }`}
            >
              <i
                className={`bi ${
                  inStock
                    ? "bi-check-circle-fill"
                    : "bi-x-circle-fill"
                }`}
              ></i>

              {inStock
                ? `${remainingItems} items remaining`
                : "Out of stock"}
            </div>

            {/* QUANTITY */}

            <div className="quantity-area">

              <span>Quantity</span>

              <div className="quantity-control">

                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((q) => q - 1)
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  disabled={quantity >= remainingItems}
                  onClick={() =>
                    setQuantity((q) => q + 1)
                  }
                >
                  +
                </button>

              </div>

            </div>

            {/* ORDER TOTAL */}

            <div className="whatsapp-order-total">
              <span>Order total</span>

              <strong>
                KSh {formattedTotal}
              </strong>
            </div>

            {/* ACTION BUTTONS */}

            <div className="product-actions">

              <button
                type="button"
                className="cart-button"
                disabled={
                  !inStock ||
                  quantity > remainingItems
                }
                onClick={addToCart}
              >
                <i className="bi bi-cart3"></i>

                Add to Cart
              </button>

              <button
                type="button"
                className="buy-button"
                disabled={
                  !inStock ||
                  quantity > remainingItems
                }
                onClick={buyNow}
              >
                <i className="bi bi-whatsapp"></i>

                Order on WhatsApp
              </button>

            </div>

            <p className="whatsapp-note">
              <i className="bi bi-shield-check"></i>
              Your order will be sent directly to our
              WhatsApp. No account or checkout required.
            </p>

            {/* BENEFITS */}

            <div className="purchase-benefits">

              <div>
                <i className="bi bi-truck"></i>
                <span>Delivery available</span>
              </div>

              <div>
                <i className="bi bi-shield-check"></i>
                <span>Secure shopping</span>
              </div>

              <div>
                <i className="bi bi-headset"></i>
                <span>Customer support</span>
              </div>

            </div>

          </div>

        </section>

        {/* PRODUCT INFORMATION */}

        <section className="product-information">

          <h2>Product Information</h2>

          <div className="information-content">

            <div className="information-item">
              <span>Product name</span>
              <strong>{product.title}</strong>
            </div>

            <div className="information-item">
              <span>Category</span>
              <strong>
                {product.category || "Not specified"}
              </strong>
            </div>

            <div className="information-item">
              <span>Total items</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="information-item">
              <span>Items remaining</span>
              <strong>{remainingItems}</strong>
            </div>

            <div className="information-item">
              <span>Availability</span>
              <strong>
                {inStock ? "Available" : "Out of stock"}
              </strong>
            </div>

            <div className="information-item">
              <span>Product ID</span>
              <strong>{product.id}</strong>
            </div>

          </div>

        </section>

        {/* SELLER */}

        <section className="seller-section">

          <div className="seller-avatar">
            <i className="bi bi-shop"></i>
          </div>

          <div className="seller-info">

            <span>Sold by</span>

            <h3>
              {product.seller_name || "Marketplace Seller"}
            </h3>

            <p>
              Check seller information before making your purchase.
            </p>

          </div>

          {product.seller_id && (
            <Link
              to={`/profile/${product.seller_id}`}
              className="seller-button"
            >
              View Seller
              <i className="bi bi-arrow-right"></i>
            </Link>
          )}

        </section>

      </main>

      <Footer />
    </>
  );
};

export default ProductPage;
