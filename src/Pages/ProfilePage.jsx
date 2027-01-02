
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./ProfilePage.css";
import Footer from "../components/Footer/Footer";

const ProfilePage = () => {
  const { profileID } = useParams();
  const navigate = useNavigate();

  // Connect this to your authentication later.
  const isOwner = false;

  const [account, setAccount] = useState({
    id: "90-wo89-wiji-0w2u-guj-uyuih",
    name: "My FavStore",
    username: "@myfavstore",
    about: "Welcome to My FavStore. We bring you quality products at affordable prices. Shop your favourites and enjoy a great shopping experience.",
    category: "Electronics & Fashion",
    profile: "/favicon.png",
    cover: "/hero.png",
    location: "Nairobi, Kenya",
    open: "Monday - Sunday, 24/7",
    whatsapp: "254758319497",
    instagram: "",
    facebook: "",
    website: "",
    verified: true,
    followers: 1250,
    rating: 4.8,
    reviews: 86,
  });

  const [products, setProducts] = useState([
    // {
    //   productID: "we209303jknml1-290801-1",
    //   name: "Samsung Galaxy S26",
    //   description: "Samsung RAM 12GB ROM 256GB",
    //   category: "Phones",
    //   price: 20290,
    //   rating: 5,
    //   images: ["/img (5).png"],
    // },
    // {
    //   productID: "w12099303jknml1-290801-1",
    //   name: "Samsung Galaxy S26",
    //   description: "Premium smartphone with amazing features.",
    //   category: "Phones",
    //   price: 20290,
    //   rating: 5,
    //   images: ["/hero.png"],
    // },
    // {
    //   productID: "we209303j239298-290801-1",
    //   name: "Samsung Galaxy S26",
    //   description: "High performance and modern design.",
    //   category: "Phones",
    //   price: 20290,
    //   rating: 4,
    //   images: ["/img (6).png"],
    // },
    // {
    //   productID: "093jk9303jknml1-290801-1",
    //   name: "Samsung Galaxy S26",
    //   description: "Quality technology at a great price.",
    //   category: "Phones",
    //   price: 20290,
    //   rating: 5,
    //   images: ["/img (4).png"],
    // },
  ]);

  const [following, setFollowing] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("products");
  const [editing, setEditing] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  const categories = [
    "All",
    ...new Set(products.map(product => product.category).filter(Boolean)),
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const saveBrand = () => {
    setEditing(false);
  };

  const saveProduct = () => {
    if (!editProduct.name || !editProduct.price) return;

    setProducts(previous =>
      previous.map(product =>
        product.productID === editProduct.productID
          ? editProduct
          : product
      )
    );

    setEditProduct(null);
  };

  return (
    <>
      <main id="brand-page">

        {/* BRAND COVER */}

        <section className="brand-cover">
          <img
            src={account.cover}
            alt="Brand cover"
            className="cover-image"
          />

          <div className="cover-overlay"></div>

          <div className="cover-content">
            <span className="brand-type">
              <i className="bi bi-shop"></i>
              OFFICIAL STORE
            </span>

            <h1>{account.name}</h1>
            <p>{account.category}</p>
          </div>
        </section>

        {/* BRAND HEADER */}

        <section className="brand-header">

          <div className="brand-identity">

            <div className="brand-logo">
              <img src={account.profile} alt={account.name} />

              {account.verified && (
                <span className="verified">
                  <i className="bi bi-check-lg"></i>
                </span>
              )}
            </div>

            <div className="brand-name">
              <h2>{account.name}</h2>
              <span>{account.username}</span>
              <p>
                <i className="bi bi-geo-alt"></i>
                {account.location}
              </p>
            </div>

          </div>

          <div className="brand-actions">

            {isOwner ? (
              <>
                <button
                  className="brand-button edit-brand"
                  onClick={() => setEditing(true)}
                >
                  <i className="bi bi-pencil"></i>
                  Edit Store
                </button>

                <button
                  className="brand-button add-product"
                  onClick={() => navigate("/create-product")}
                >
                  <i className="bi bi-plus-lg"></i>
                  Add Product
                </button>
              </>
            ) : (
              <>
                <button
                  className={`brand-button follow-button ${following ? "following" : ""}`}
                  onClick={() => setFollowing(!following)}
                >
                  <i className={`bi ${following ? "bi-check-lg" : "bi-plus-lg"}`}></i>
                  {following ? "Following" : "Follow Store"}
                </button>

                {account.whatsapp && (
                  <a
                    className="brand-button whatsapp-button"
                    href={`https://wa.me/${account.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-whatsapp"></i>
                    Contact
                  </a>
                )}
              </>
            )}

          </div>

        </section>

        {/* BRAND STATISTICS */}

        <section className="brand-stats">

          <div className="stat">
            <i className="bi bi-box-seam"></i>
            <div>
              <h3>{products.length}</h3>
              <span>Products</span>
            </div>
          </div>

          <div className="stat">
            <i className="bi bi-people"></i>
            <div>
              <h3>{(account.followers + (following ? 1 : 0)).toLocaleString()}</h3>
              <span>Followers</span>
            </div>
          </div>

          <div className="stat">
            <i className="bi bi-star-fill"></i>
            <div>
              <h3>{account.rating}/5</h3>
              <span>{account.reviews} Reviews</span>
            </div>
          </div>

          <div className="stat">
            <i className="bi bi-clock"></i>
            <div>
              <h3>Open</h3>
              <span>Business hours</span>
            </div>
          </div>

        </section>

        {/* BRAND DESCRIPTION */}

        <section className="brand-about">

          <div className="section-heading">
            <h2>About this store</h2>
            <button onClick={() => setShowInfo(!showInfo)}>
              {showInfo ? "Show less" : "More information"}
              <i className={`bi ${showInfo ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
            </button>
          </div>

          <p>{account.about}</p>

          {showInfo && (
            <div className="brand-extra">

              <div>
                <i className="bi bi-geo-alt"></i>
                <span>
                  <strong>Location</strong>
                  {account.location}
                </span>
              </div>

              <div>
                <i className="bi bi-calendar-week"></i>
                <span>
                  <strong>Opening hours</strong>
                  {account.open}
                </span>
              </div>

              <div>
                <i className="bi bi-tag"></i>
                <span>
                  <strong>Category</strong>
                  {account.category}
                </span>
              </div>

              {account.website && (
                <div>
                  <i className="bi bi-globe"></i>
                  <span>
                    <strong>Website</strong>
                    <a href={account.website} target="_blank" rel="noreferrer">
                      Visit website
                    </a>
                  </span>
                </div>
              )}

            </div>
          )}

          <div className="brand-socials">

            {account.whatsapp && (
              <a href={`https://wa.me/${account.whatsapp}`} target="_blank" rel="noreferrer">
                <i className="bi bi-whatsapp"></i>
              </a>
            )}

            {account.instagram && (
              <a href={account.instagram} target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i>
              </a>
            )}

            {account.facebook && (
              <a href={account.facebook} target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
            )}

          </div>

        </section>

        {/* STORE NAVIGATION */}

        <section className="brand-content">

          <div className="brand-tabs">
            <button
              className={activeTab === "products" ? "active" : ""}
              onClick={() => setActiveTab("products")}
            >
              Products
            </button>

            <button
              className={activeTab === "reviews" ? "active" : ""}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews
            </button>

            <button
              className={activeTab === "about" ? "active" : ""}
              onClick={() => setActiveTab("about")}
            >
              Store details
            </button>
          </div>

          {/* PRODUCTS */}

          {activeTab === "products" && (
            <div className="brand-products">

              <div className="products-heading">
                <div>
                  <h2>Explore our products</h2>
                  <p>Find something you will love.</p>
                </div>

                <span>{filteredProducts.length} items</span>
              </div>

              <div className="product-filters">

                <div className="brand-search">
                  <i className="bi bi-search"></i>
                  <input
                    type="text"
                    placeholder="Search this store..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>

                <div className="category-filters">
                  {categories.map(item => (
                    <button
                      key={item}
                      className={category === item ? "active" : ""}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

              </div>

              {filteredProducts.length > 0 ? (
                <div className="brand-product-grid">

                  {filteredProducts.map(product => (
                    <article className="brand-product" key={product.productID}>

                      <div
                        className="brand-product-image"
                        onClick={() => navigate(`/shop/${product.productID}`)}
                      >
                        <img
                          src={product.images?.[0]}
                          alt={product.name}
                        />

                        <span className="product-category-tag">
                          {product.category}
                        </span>

                        <button
                          className="save-product"
                          onClick={e => {
                            e.stopPropagation();
                            // Connect to your wishlist here.
                          }}
                        >
                          <i className="bi bi-bookmark"></i>
                        </button>
                      </div>

                      <div className="brand-product-info">

                        <div className="product-card-rating">
                          <i className="bi bi-star-fill"></i>
                          {product.rating || "New"}
                        </div>

                        <h3
                          onClick={() => navigate(`/shop/${product.productID}`)}
                        >
                          {product.name}
                        </h3>

                        <p>{product.description}</p>

                        <div className="product-card-bottom">
                          <strong>
                            KSh {Number(product.price).toLocaleString("en-KE")}
                          </strong>

                          <button
                            onClick={() => navigate(`/shop/${product.productID}`)}
                          >
                            View
                            <i className="bi bi-arrow-up-right"></i>
                          </button>
                        </div>

                      </div>

                      {isOwner && (
                        <button
                          className="owner-edit-product"
                          onClick={() => setEditProduct({...product})}
                        >
                          <i className="bi bi-pencil"></i>
                          Edit
                        </button>
                      )}

                    </article>
                  ))}

                </div>
              ) : (
                <div className="brand-empty">
                  <i className="bi bi-search"></i>
                  <h3>No products found</h3>
                  <p>Try searching for something else.</p>
                </div>
              )}

            </div>
          )}

          {/* REVIEWS */}

          {activeTab === "reviews" && (
            <div className="brand-reviews">
              <i className="bi bi-star-half"></i>
              <h2>{account.rating} out of 5</h2>
              <p>Based on {account.reviews} customer reviews.</p>
              <span>Customer reviews will appear here when connected to your reviews table.</span>
            </div>
          )}

          {/* STORE DETAILS */}

          {activeTab === "about" && (
            <div className="brand-details-tab">
              <h2>Business information</h2>
              <p>{account.about}</p>

              <div>
                <strong>Location</strong>
                <span>{account.location}</span>
              </div>

              <div>
                <strong>Business hours</strong>
                <span>{account.open}</span>
              </div>

              <div>
                <strong>Business category</strong>
                <span>{account.category}</span>
              </div>
            </div>
          )}

        </section>

      </main>

      {/* EDIT BRAND */}

      {editing && (
        <div className="brand-popup">
          <div className="brand-popup-content">

            <div className="popup-heading">
              <h2>Edit Store</h2>
              <button onClick={() => setEditing(false)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <label>Business name</label>
            <input
              value={account.name}
              onChange={e => setAccount({...account, name: e.target.value})}
            />

            <label>Business category</label>
            <input
              value={account.category}
              onChange={e => setAccount({...account, category: e.target.value})}
            />

            <label>Description</label>
            <textarea
              value={account.about}
              onChange={e => setAccount({...account, about: e.target.value})}
            />

            <label>Location</label>
            <input
              value={account.location}
              onChange={e => setAccount({...account, location: e.target.value})}
            />

            <label>WhatsApp number</label>
            <input
              value={account.whatsapp}
              onChange={e => setAccount({...account, whatsapp: e.target.value})}
            />

            <div className="popup-buttons">
              <button onClick={() => setEditing(false)}>Cancel</button>
              <button onClick={saveBrand}>Save changes</button>
            </div>

          </div>
        </div>
      )}

      {/* EDIT PRODUCT */}

      {editProduct && (
        <div className="brand-popup">
          <div className="brand-popup-content">

            <div className="popup-heading">
              <h2>Edit Product</h2>
              <button onClick={() => setEditProduct(null)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <label>Product name</label>
            <input
              value={editProduct.name}
              onChange={e => setEditProduct({...editProduct, name: e.target.value})}
            />

            <label>Description</label>
            <textarea
              value={editProduct.description}
              onChange={e => setEditProduct({...editProduct, description: e.target.value})}
            />

            <label>Price (KSh)</label>
            <input
              type="number"
              value={editProduct.price}
              onChange={e => setEditProduct({...editProduct, price: e.target.value})}
            />

            <div className="popup-buttons">
              <button onClick={() => setEditProduct(null)}>Cancel</button>
              <button onClick={saveProduct}>Save changes</button>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ProfilePage;
