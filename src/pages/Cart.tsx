import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
          bg-gray-100
        "
      >
        <h1
          className="
            text-5xl
            font-bold
            mb-12
          "
        >
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div
            className="
              text-center
              py-24
            "
          >
            <h2
              className="
                text-3xl
                font-semibold
                mb-6
              "
            >
              Your Cart Is Empty
            </h2>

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
              "
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div
            className="
              grid
              lg:grid-cols-3
              gap-10
            "
          >
            {/* Cart Items */}

            <div
              className="
                lg:col-span-2
                space-y-6
              "
            >
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="
                    bg-white
                    rounded-[32px]
                    p-8
                    shadow-sm
                    flex
                    flex-col
                    md:flex-row
                    gap-8
                  "
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="
                      w-48
                      h-48
                      object-cover
                      rounded-3xl
                    "
                  />

                  <div className="flex-1">
                    <h2
                      className="
                        text-3xl
                        font-bold
                      "
                    >
                      {item.name}
                    </h2>

                    <p
                      className="
                        text-gray-500
                        text-lg
                        mt-1
                      "
                    >
                      {item.brand}
                    </p>

                    <p
                      className="
                        text-3xl
                        font-bold
                        mt-4
                      "
                    >
                      ₹{item.price}
                    </p>

                    <p
                      className="
                        text-gray-500
                        mt-2
                      "
                    >
                      Subtotal: ₹
                      {item.price *
                        item.quantity}
                    </p>

                    <div
                      className="
                        flex
                        items-center
                        gap-4
                        mt-6
                      "
                    >
                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id
                          )
                        }
                        className="
                          w-10
                          h-10
                          rounded-full
                          bg-gray-100
                          hover:bg-gray-200
                          transition
                        "
                      >
                        −
                      </button>

                      <span
                        className="
                          text-lg
                          font-semibold
                        "
                      >
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(
                            item.id
                          )
                        }
                        className="
                          w-10
                          h-10
                          rounded-full
                          bg-gray-100
                          hover:bg-gray-200
                          transition
                        "
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                    className="
                      h-fit
                      text-gray-500
                      hover:text-red-500
                      transition
                    "
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}

            <div
              className="
                bg-white
                rounded-[32px]
                p-8
                shadow-sm
                h-fit
                sticky
                top-28
              "
            >
              <h2
                className="
                  text-3xl
                  font-bold
                  mb-8
                "
              >
                Order Summary
              </h2>

              <div
                className="
                  flex
                  justify-between
                  mb-4
                "
              >
                <span>Subtotal</span>
                <span>
                  ₹{totalPrice}
                </span>
              </div>

              <div
                className="
                  flex
                  justify-between
                  mb-4
                "
              >
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div
                className="
                  flex
                  justify-between
                  mb-6
                "
              >
                <span>Taxes</span>
                <span>Included</span>
              </div>

              <hr className="my-6" />

              <div
                className="
                  flex
                  justify-between
                  text-2xl
                  font-bold
                "
              >
                <span>Total</span>
                <span>
                  ₹{totalPrice}
                </span>
              </div>

              <Link
                to="/checkout"
                className="
                  block
                  mt-8
                  bg-black
                  text-white
                  text-center
                  py-4
                  rounded-full
                  font-semibold
                  hover:bg-gray-800
                  transition
                "
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Cart;