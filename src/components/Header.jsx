import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Header() {
  const cart = useSelector((state) => state.cart);

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <span className="navbar-brand">Products App</span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <Link className="nav-link" to="/">
              Products list
            </Link>
            <Link className="nav-link" to="/settings">
              Settings
            </Link>

            <Link className="nav-link" to="/cart">
              Cart
              {cart.totalItems > 0 && (
                <span
                  className="badge rounded-pill bg-danger mx-1"
                  style={{ fontSize: "0.7rem" }}
                >
                  {cart.totalItems}
                </span>
              )}
            </Link>
            <Link className="nav-link" to="/register">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
