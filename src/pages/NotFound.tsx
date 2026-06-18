import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <>
      <Navbar />

      <div
        className="
          min-h-[70vh]
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-6
        "
      >
        <h1
          className="
            text-8xl
            font-bold
            text-blue-600
          "
        >
          404
        </h1>

        <h2
          className="
            text-3xl
            font-semibold
            mt-4
          "
        >
          Page Not Found
        </h2>

        <p
          className="
            text-gray-500
            mt-3
            mb-8
          "
        >
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-blue-700
            transition
          "
        >
          Back To Home
        </Link>
      </div>

      <Footer />
    </>
  );
};

export default NotFound;