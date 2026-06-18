import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { Link } from 'react-router-dom';

import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } =
    useCart();

  return (
    <>
      <Navbar />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
          min-h-screen
        "
      >
        <h1
          className="
            text-5xl
            font-bold
            mb-12
          "
        >
          My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">
              💔
            </div>

            <h2
              className="
                text-3xl
                font-bold
                mb-4
              "
            >
              Your Wishlist Is Empty
            </h2>

            <p
              className="
                text-gray-500
                mb-8
              "
            >
              Save your favourite smartphones here.
            </p>

            <Link
              to="/products"
              className="
                inline-block
                bg-black
                text-white
                px-8
                py-4
                rounded-full
                font-semibold
                hover:bg-gray-800
                transition
              "
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div
            className="
              grid
              sm:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="
                  bg-white
                  rounded-[28px]
                  overflow-hidden
                  shadow-md
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    w-full
                    h-56
                    object-cover
                  "
                />

                <div className="p-6">
                  <p
                    className="
                      uppercase
                      tracking-[4px]
                      text-xs
                      text-gray-500
                      mb-2
                    "
                  >
                    {item.brand}
                  </p>

                  <h2
                    className="
                      text-2xl
                      font-bold
                      mb-3
                    "
                  >
                    {item.name}
                  </h2>

                  <p
                    className="
                      text-green-600
                      text-3xl
                      font-bold
                      mb-6
                    "
                  >
                    ₹{item.price}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        addToCart(item);
                        removeFromWishlist(item.id);
                      }}
                      className="
                        flex-1
                        bg-black
                        text-white
                        py-3
                        rounded-full
                        font-medium
                        hover:bg-gray-800
                        transition
                      "
                    >
                      Add To Cart
                    </button>

                    <button
                      onClick={() =>
                        removeFromWishlist(
                          item.id
                        )
                      }
                      className="
                        px-5
                        rounded-full
                        border
                        border-gray-300
                        hover:bg-red-50
                        hover:border-red-300
                        transition
                      "
                    >
                      ❌
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Wishlist;