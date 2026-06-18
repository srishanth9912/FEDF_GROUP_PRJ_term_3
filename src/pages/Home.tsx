import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

import { Link } from 'react-router-dom';

import { getAllProducts } from '../services/productService';

const products = getAllProducts().slice(0, 8);

const brands = [
  {
    name: 'Apple',
    logo: '/brands/apple.png',
  },
  {
    name: 'Samsung',
    logo: '/brands/samsung.png',
  },
  {
    name: 'OnePlus',
    logo: '/brands/oneplus.png',
  },
  {
    name: 'Google',
    logo: '/brands/pixel.png',
  },
];

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section
        className="
          relative
          min-h-[85vh]
          flex
          items-center
          text-white
        "
      >
        <div
          className="
            absolute
            inset-0
          "
        >
          <img
            src="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=1800"
            alt="Hero"
            className="
              w-full
              h-full
              object-cover
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-black/70
            "
          />
        </div>

        <div
          className="
            relative
            max-w-7xl
            mx-auto
            px-6
            w-full
          "
        >
          <div className="max-w-3xl">
            <p
              className="
                uppercase
                tracking-[6px]
                text-gray-300
                mb-4
              "
            >
              Premium Smartphones
            </p>

            <h1
              className="
                text-6xl
                md:text-8xl
                font-bold
                leading-none
                mb-6
              "
            >
              Think Different.
            </h1>

            <p
              className="
                text-xl
                text-gray-300
                mb-10
              "
            >
              Discover flagship smartphones from
              Apple, Samsung, OnePlus and Google.
            </p>

            <Link
              to="/products"
              className="
                inline-block
                bg-white
                text-black
                px-8
                py-4
                rounded-full
                font-semibold
                hover:scale-105
                transition
              "
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Brands */}

      <section className="bg-gray-250 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="
              text-5xl
              font-bold
              text-center
              mb-12
            "
          >
            Featured Brands
          </h2>

          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-4
              gap-6
            "
          >
            {brands.map((brand) => (
              <Link
                key={brand.name}
                to={`/products?brand=${brand.name}`}
                className="
                  bg-white
                  rounded-3xl
                  shadow-md
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                  p-8
                  text-center
                "
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="
                    h-16
                    w-16
                    mx-auto
                    object-contain
                    mb-4
                  "
                />

                <h3 className="text-xl font-semibold">
                  {brand.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        className="
          bg-gray-100
          py-24
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-6
          "
        >
          <h2
            className="
              text-5xl
              font-bold
              text-center
              mb-12
            "
          >
            Featured Products
          </h2>

          <div
            className="
              grid
              sm:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="
          py-28
          bg-black
          text-white
          text-center
          border-t
          border-white/10
        "
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="
              text-5xl
              md:text-6xl
              font-bold
              mb-6
            "
          >
            Experience The Future.
          </h2>

          <p
            className="
              text-xl
              text-gray-400
              mb-10
            "
          >
            Explore our latest collection of
            premium smartphones.
          </p>

          <Link
            to="/products"
            className="
              inline-block
              bg-white
              text-black
              px-10
              py-4
              rounded-full
              font-semibold
              hover:scale-105
              transition
            "
          >
            Browse Products
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;