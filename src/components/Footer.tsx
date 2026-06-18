import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      className="
        bg-[#111111]
        text-white
        border-t
      border-gray-800
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-8
          py-16
        "
      >
        <div
          className="
            grid
            md:grid-cols-3
            gap-8
            items-start
          "
        >
          {/* Brand */}

          <div className="text-center md:text-left">
            <h2
              className="
                text-4xl
                font-bold
                mb-4
              "
            >
              📱 Mobile Store
            </h2>

            <p
              className="
                text-gray-400
                leading-8
                text-lg
              "
            >
              Premium smartphones
              from the world's
              leading brands.
            </p>
          </div>

          {/* Quick Links */}

          <div className="text-center md:text-left">
            <h3
              className="
                text-xl
                font-semibold
                mb-5
              "
            >
              Quick Links
            </h3>

            <ul
              className="
                space-y-3
                text-gray-400
              "
            >
              <li>
                <Link
                  to="/"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}

          <div className="text-center md:text-left">
            <h3
              className="
                text-xl
                font-semibold
                mb-5
              "
            >
              Follow Us
            </h3>

            <ul
              className="
                space-y-3
                text-gray-400
              "
            >
              <li>
                <a
                  href="#"
                  className="
                    hover:text-pink-500
                    transition
                  "
                >
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="
                    hover:text-blue-500
                    transition
                  "
                >
                  Facebook
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="
                    hover:text-sky-400
                    transition
                  "
                >
                  Twitter
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="
                    hover:text-blue-300
                    transition
                  "
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="
            border-t
            border-gray-800
            mt-12
            pt-8
            text-center
            text-gray-500
          "
        >
          © 2026 Mobile Store.
          All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;