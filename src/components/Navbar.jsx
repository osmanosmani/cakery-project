import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

function Navbar() {
  return (
    <nav className="site-nav">
      <Link to="/" className="logo">
        <img src={logo} alt="Munamii Cakery logo" className="logo-image" />
      </Link>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;