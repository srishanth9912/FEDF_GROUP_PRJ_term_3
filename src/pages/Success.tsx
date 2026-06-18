import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Success = () => {
  return (
    <>
      <Navbar />

      <div
        className="
          min-h-[80vh]
          flex
          items-center
          justify-center
          bg-[#f5f5f7]
          px-6
        "
      >
        <div
          className="
            bg-white
            rounded-[32px]
            p-12
            text-center
            shadow-lg
            max-w-xl
            w-full
          "
        >
          <div className="text-7xl mb-6">
            ✅
          </div>

          <h1
            className="
              text-5xl
              font-bold
              mb-4
            "
          >
            Order Successful
          </h1>

          <p
            className="
              text-gray-600
              text-lg
              mb-8
            "
          >
            Thank you for your purchase.
            Your order has been placed successfully.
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
            Continue Shopping
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Success;