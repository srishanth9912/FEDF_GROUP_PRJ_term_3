import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const [name, setName] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [phone, setPhone] =
    useState('');

  const [address, setAddress] =
    useState('');

    const handleSubmit = (
      e: React.FormEvent
    ) => {
      e.preventDefault();
    
      if (
        name.trim().length < 3
      ) {
        alert(
          'Name must contain at least 3 characters'
        );
        return;
      }
    
      if (
        !email.includes('@')
      ) {
        alert(
          'Enter a valid email'
        );
        return;
      }
    
      if (
        phone.length !== 10
      ) {
        alert(
          'Phone number must be 10 digits'
        );
        return;
      }
    
      clearCart();
    
      navigate('/success');
    };

  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <>
      <Navbar />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-12
        "
      >
        <h1
          className="
            text-4xl
            font-bold
            mb-10
            text-center
          "
        >
          Checkout
        </h1>

        <div
          className="
            grid
            lg:grid-cols-3
            gap-8
          "
        >
          {/* Form */}

          <div
            className="
              lg:col-span-2
              bg-white
              rounded-3xl
              shadow-lg
              p-8
            "
          >
            <h2
              className="
                text-2xl
                font-bold
                mb-6
              "
            >
              Billing Details
            </h2>

            <form
              onSubmit={handleSubmit}
              className="
                space-y-5
              "
            >
              <div>
                <label
                  className="
                    block
                    mb-2
                    font-medium
                  "
                >
                  Full Name
                </label>

                <input
                  aria-label="Full Name"
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    bg-[#f5f5f7]
                    border
                    border-transparent
                    focus:border-black
                    focus:outline-none
                  "
                  required
                />
              </div>

              <div>
                <label
                  className="
                    block
                    mb-2
                    font-medium
                  "
                >
                  Email
                </label>

                <input
                  aria-label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    bg-[#f5f5f7]
                    border
                    border-transparent
                    focus:border-black
                    focus:outline-none
                  "
                  required
                />
              </div>

              <div>
                <label
                  className="
                    block
                    mb-2
                    font-medium
                  "
                >
                  Phone Number
                </label>

                <input
                  aria-label="Phone Number"
                  type="tel"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    bg-[#f5f5f7]
                    border
                    border-transparent
                    focus:border-black
                    focus:outline-none
                  "
                  required
                />
              </div>

              <div>
                <label
                  className="
                    block
                    mb-2
                    font-medium
                  "
                >
                  Delivery Address
                </label>

                <textarea
                  aria-label="Delivery Address"
                  rows={4}
                  value={address}
                  onChange={(e) =>
                    setAddress(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    bg-[#f5f5f7]
                    border
                    border-transparent
                    focus:border-black
                    focus:outline-none
                  "
                  required
                />
              </div>

              <button
                type="submit"
                className="
                  w-full
                  bg-black
                  text-white
                  py-4
                  rounded-full
                  font-semibold
                  hover:bg-gray-800
                  transition
                "
              >
                Place Order
              </button>
            </form>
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

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="
                    flex
                    justify-between
                    items-center
                  "
                >
                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p
                      className="
                        text-sm
                        text-gray-500
                      "
                    >
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <span className="font-medium">
                    ₹
                    {item.price *
                      item.quantity}
                  </span>
                </div>
              ))}

              <hr className="my-6" />

              <div
                className="
                  flex
                  justify-between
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
                "
              >
                <span>Shipping</span>

                <span>Free</span>
              </div>

              <div
                className="
                  flex
                  justify-between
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
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;