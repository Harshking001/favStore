
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../../social/src/lib/supabaseClient";
import "./ShopPage.css";
import Footer from "../components/Footer/Footer";

// Categories
const categories = [
  { name: "All", value: "all", icon: "bi-grid" },
  { name: "Phones", value: "phones", icon: "bi-phone" },
  { name: "Fashion", value: "fashion", icon: "bi-bag" },
  { name: "Electronics", value: "electronics", icon: "bi-laptop" },
  { name: "Furniture", value: "furniture", icon: "bi-house" },
  { name: "Sports", value: "sports", icon: "bi-dribbble" },
];

// Subcategories
const filterC = {
  phones: ["All", "Smartphones", "Accessories", "Tablets"],
  fashion: ["All", "Men", "Women", "Shoes", "Accessories"],
  electronics: ["All", "Computers", "Headphones", "Cameras"],
  furniture: ["All", "Chairs", "Tables", "Beds"],
  sports: ["All", "Football", "Gym", "Sportswear"],
};

// Safely convert database values into searchable text
const toText = (value) => {
  if (value === null || value === undefined) return "";

  if (typeof value === "string") return value;

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(toText).join(" ");
  }

  if (typeof value === "object") {
    return toText(
      value.name ??
      value.title ??
      value.value ??
      value.label ??
      ""
    );
  }

  return "";
};

// Safely get product image
const getProductImage = (product) => {
  const images = product.images;

  if (Array.isArray(images)) {
    const firstImage = images[0];

    if (typeof firstImage === "string") return firstImage;

    if (firstImage && typeof firstImage === "object") {
      return firstImage.url || firstImage.src || "/images/placeholder.png";
    }

    return "/images/placeholder.png";
  }

  if (typeof images === "string") return images;

  if (images && typeof images === "object") {
    return images.url || images.src || "/images/placeholder.png";
  }

  return "/images/placeholder.png";
};

// Safe localStorage reader
const getCart = () => {
  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
};

const ShopPage = () => {
  const navigate = useNavigate();
  const { Filter } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    Filter?.toLowerCase() || "all"
  );
  const [activeSubcategory, setActiveSubcategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  const [wishlist, setWishlist] = useState([]);

  const [cartCount, setCartCount] = useState(() =>
    getCart().reduce(
      (total, item) => total + Number(item.quantity || 1),
      0
    )
  );

  // Fetch products from Supabase
  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setProducts(data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(err.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Update category when URL changes
  useEffect(() => {
    setActiveCategory(Filter?.toLowerCase() || "all");
    setActiveSubcategory("All");
  }, [Filter]);

  // Add product to cart
  const addToCart = (product) => {
    try {
      const cart = getCart();

      const productId = product.id ?? product.productID;

      const existingProduct = cart.find(
        (item) => String(item.id) === String(productId)
      );

      if (existingProduct) {
        existingProduct.quantity =
          Number(existingProduct.quantity || 1) + 1;
      } else {
        cart.push({
          id: productId,
          title: product.title,
          price: product.price,
          image: getProductImage(product),
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      const total = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 1),
        0
      );

      setCartCount(total);
    } catch (err) {
      console.error("Could not update cart:", err);
    }
  };

  // Wishlist
  const toggleWishlist = (productId) => {
    setWishlist((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    );
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const title = toText(product.title).toLowerCase();
      const description = toText(product.description).toLowerCase();
      const category = toText(product.category).toLowerCase();
      const subcategory = toText(
        product.subcategory ?? product.sub_category ?? ""
      ).toLowerCase();

      const searchText = search.toLowerCase().trim();

      // Search
      const matchesSearch =
        title.includes(searchText) ||
        description.includes(searchText) ||
        category.includes(searchText);

      // Category
      const matchesCategory =
        activeCategory === "all" ||
        category.includes(activeCategory.toLowerCase());

      // Subcategory
      const matchesSubcategory =
        activeSubcategory === "All" ||
        subcategory.includes(activeSubcategory.toLowerCase()) ||
        title.includes(activeSubcategory.toLowerCase()) ||
        description.includes(activeSubcategory.toLowerCase());

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubcategory
      );
    });
  }, [products, search, activeCategory, activeSubcategory]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];

    if (sortBy === "low-high") {
      sorted.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    }

    if (sortBy === "high-low") {
      sorted.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    }

    if (sortBy === "name") {
      sorted.sort((a, b) =>
        toText(a.title).localeCompare(toText(b.title))
      );
    }

    return sorted;
  }, [filteredProducts, sortBy]);

  const currentSubcategories = filterC[activeCategory] || ["All"];

  return (
    <>
      <div id="shop-page">

        {/* HEADER */}
        <header className="shop-header">
          <div
            className="shop-logo"
            onClick={() => navigate("/shop")}
          >
            <i className="bi bi-shop"></i>
            <span>MyShop</span>
          </div>

          <div className="shop-header-actions">

            <button
              className="shop-icon-button"
              onClick={() => navigate("/wishlist")}
              aria-label="Wishlist"
            >
              <i className="bi bi-heart"></i>

              {wishlist.length > 0 && (
                <span className="shop-count">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              className="shop-icon-button"
              onClick={() => navigate("/cart")}
              aria-label="Cart"
            >
              <i className="bi bi-cart3"></i>

              {cartCount > 0 && (
                <span className="shop-count">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </header>

        {/* HERO */}
        <section className="shop-hero">
          <div>
            <span className="shop-hero-label">
              WELCOME TO OUR STORE
            </span>

            <h1>Find what you love.</h1>

            <p>
              Discover products you'll enjoy at prices you'll love.
            </p>
          </div>

          <i className="bi bi-bag-heart shop-hero-icon"></i>
        </section>

        {/* SEARCH */}
        <section className="shop-search-section">
          <div className="shop-search">

            <i className="bi bi-search"></i>

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}

          </div>
        </section>

        {/* CATEGORIES */}
        <section className="shop-categories">

          {categories.map((category) => (
            <button
              key={category.value}
              className={
                activeCategory === category.value
                  ? "shop-category active"
                  : "shop-category"
              }
              onClick={() => {
                setActiveCategory(category.value);
                setActiveSubcategory("All");
              }}
            >
              <i className={`bi ${category.icon}`}></i>
              {category.name}
            </button>
          ))}

        </section>

        {/* SUBCATEGORIES */}
        {currentSubcategories.length > 1 && (
          <section className="shop-subcategories">

            {currentSubcategories.map((subcategory) => (
              <button
                key={subcategory}
                className={
                  activeSubcategory === subcategory
                    ? "subcategory active"
                    : "subcategory"
                }
                onClick={() => setActiveSubcategory(subcategory)}
              >
                {subcategory}
              </button>
            ))}

          </section>
        )}

        {/* PRODUCTS */}
        <section className="shop-products-section">

          <div className="shop-products-top">

            <div>
              <h2>Explore Products</h2>

              <p>
                {loading
                  ? "Loading products..."
                  : `${sortedProducts.length} products found`}
              </p>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="recommended">Recommended</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="shop-message">
              <i className="bi bi-arrow-repeat"></i>
              <p>Loading products...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="shop-message shop-error">

              <i className="bi bi-exclamation-circle"></i>

              <p>{error}</p>

              <button onClick={fetchProducts}>
                Try again
              </button>

            </div>
          )}

          {/* EMPTY */}
          {!loading && !error && sortedProducts.length === 0 && (
            <div className="shop-message">

              <i className="bi bi-search"></i>

              <h3>No products found</h3>

              <p>Try another search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                  setActiveSubcategory("All");
                }}
              >
                Clear filters
              </button>

            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && sortedProducts.length > 0 && (

            <div className="products-grid">

              {sortedProducts.map((product) => {

                const productId = product.id ?? product.productID;
                const productImage = getProductImage(product);

                return (
                  <article
                    className="shop-product-card"
                    key={productId}
                  >

                    {/* IMAGE */}
                    <div
                      className="product-image-container"
                      onClick={() =>
                        navigate(`/shop/${productId}`)
                      }
                    >
                      <img
                        src={productImage}
                        alt={toText(product.title) || "Product"}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "/images/placeholder.png";
                        }}
                      />

                      <span className="product-category-badge">
                        {toText(product.category) || "Product"}
                      </span>

                      <button
                        className={
                          wishlist.includes(productId)
                            ? "product-wishlist active"
                            : "product-wishlist"
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(productId);
                        }}
                        aria-label="Toggle wishlist"
                      >
                        <i
                          className={
                            wishlist.includes(productId)
                              ? "bi bi-heart-fill"
                              : "bi bi-heart"
                          }
                        ></i>
                      </button>

                    </div>

                    {/* DETAILS */}
                    <div className="shop-product-details">

                      <h3
                        onClick={() =>
                          navigate(`/shop/${productId}`)
                        }
                      >
                        {toText(product.title) || "Untitled product"}
                      </h3>

                      <p className="product-description">
                        {toText(product.description) ||
                          "Discover this product."}
                      </p>

                      <div className="product-price-row">
                        <strong>
                          KSh{" "}
                          {Number(product.price || 0).toLocaleString()}
                        </strong>
                      </div>

                      {/* ACTIONS */}
                      <div className="product-card-actions">

                        <button
                          className="add-to-cart-button"
                          onClick={() => addToCart(product)}
                        >
                          <i className="bi bi-cart-plus"></i>
                          Add to cart
                        </button>

                        <button
                          className="view-product-button"
                          onClick={() =>
                            navigate(`/shop/${productId}`)
                          }
                          aria-label="View product"
                        >
                          <i className="bi bi-arrow-up-right"></i>
                        </button>

                      </div>

                    </div>

                  </article>
                );
              })}

            </div>
          )}

        </section>

      </div>

      <Footer />
    </>
  );
};

export default ShopPage;
