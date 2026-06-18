import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const {
    isLoggedIn,
    logout,
  } = useAuth();

  return (
    <nav
      className="
        bg-black/90
        backdrop-blur-md
        sticky
        top-0
        z-50
        text-white
      "
    >
      <div
        className="
          w-full
          px-6
          py-4
          flex
          justify-between
          items-center
        "
      >
        <NavLink
          to="/"
          className="
            text-xl
            font-semibold
            tracking-wide
          "
        >
          Mobile Store
        </NavLink>

        <div className="flex gap-6 font-medium">
          <NavLink to="/" className="
          hover:text-gray-300
          transition
          duration-300
          ">
            Home
          </NavLink>

          <NavLink to="/products" className="
          hover:text-gray-300
          transition
          duration-300
          ">
            Products
          </NavLink>

          <NavLink to="/cart" className="
          hover:text-gray-300
          transition
          duration-300
          ">
            Cart
          </NavLink>

          <NavLink to="/wishlist" className="
          hover:text-gray-300
          transition
          duration-300
          ">
            Wishlist
          </NavLink>

          {isLoggedIn && (
            <NavLink
              to="/admin"
            >
              Admin
            </NavLink>
          )}

          {isLoggedIn ? (
            <button
              onClick={logout}
              className="
                text-red-500
                font-semibold
              "
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;