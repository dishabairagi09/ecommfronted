import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  isAdmin,
  isLoggedIn,
  logout
} from "../services/authService";

export default function Navbar() {
  const navigate = useNavigate();

  const admin = isAdmin();
  const loggedIn = isLoggedIn();

  // ✅ CORRECT FOR YOUR CART SLICE (ARRAY)
  const cartCount = useSelector(state =>
    state.cart.reduce((total, item) => total + item.qty, 0)
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 sticky-top">
      <Link className="navbar-brand" to="/">Shop 🛒</Link>

      <div className="navbar-nav ms-auto align-items-center">

        <Link className="nav-link" to="/">Home</Link>

        {/* USER LINKS */}
        {!admin && loggedIn && (
          <>
            <Link className="nav-link" to="/men">Men</Link>
            <Link className="nav-link" to="/women">Women</Link>

            {/* 🛒 CART WITH COUNT */}
            <Link className="nav-link position-relative" to="/cart">
              Cart
              {cartCount > 0 && (
                <span
                  className="badge bg-danger position-absolute top-0 start-100 translate-middle"
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </>
        )}

        {/* ADMIN LINKS */}
        {admin && (
          <>
            <Link className="nav-link" to="/add-product">Add Product</Link>
            <Link className="nav-link" to="/admin">Products</Link>
          </>
        )}

        {/* AUTH LINKS */}
        {!loggedIn && (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/signup">Signup</Link>
          </>
        )}

        {loggedIn && (
          <button
            className="btn btn-danger ms-3"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}
