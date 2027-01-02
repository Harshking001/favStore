
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="main-footer">

      <div className="footer">

        {/* BRAND */}
        <div className="footer-brand">
          <h3>
            My FavStore MTP
            <i className="bi bi-cart3-fill"></i>
          </h3>

          <p>
            Shop your favorites 😍
            <br />
            Quality products at your favorite prices.
          </p>

          <div className="footer-brand-tag">
            <i className="bi bi-heart-fill"></i>
            Made for your shopping experience
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links-section">
          <h3>Quick Links</h3>

          <div className="links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "link active" : "link"
              }
            >
              <i className="bi bi-house"></i>
              Home
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive ? "link active" : "link"
              }
            >
              <i className="bi bi-shop"></i>
              Shop
            </NavLink>

            <NavLink
              to="/activities"
              className={({ isActive }) =>
                isActive ? "link active" : "link"
              }
            >
              <i className="bi bi-activity"></i>
              Activities
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "link active" : "link"
              }
            >
              <i className="bi bi-cart3"></i>
              Cart
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? "link active" : "link"
              }
            >
              <i className="bi bi-person"></i>
              Profile
            </NavLink>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="footer-social-section">
          <h3>Follow Us</h3>

          <p>Stay connected with us on social media.</p>

          <div className="follow">

            <a
              href="https://www.facebook.com/profile.php?id=61598428228582"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook"></i>
            </a>

            <a
              href="https://instagram.com/favStore_254"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>

            <a
              href="https://tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <i className="bi bi-tiktok"></i>
            </a>

          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div id="footer">
        <p>
          © 2027 My FavStore MTP. All rights reserved.
        </p>

        <span>
          Shop your favorite products at your favorite prices.
        </span>
      </div>

    </footer>
  );
};

export default Footer;
