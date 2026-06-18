import { useState } from 'react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

import {
  useNavigate,
  useSearchParams,
} from 'react-router-dom';

import {
  getAllProducts,
} from '../services/productService';

const brands = [
  {
    name: 'All',
    logo: '🔥',
  },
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

const Products = () => {
  const products =
    getAllProducts();
    console.log(
      getAllProducts()
    );


  const [search, setSearch] =
    useState('');

  const navigate =
    useNavigate();

  const [searchParams] =
    useSearchParams();

  const selectedBrand =
    searchParams.get('brand') ||
    'All';

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesBrand =
        selectedBrand === 'All'
          ? true
          : product.brand ===
            selectedBrand;
        
      return (
        matchesSearch &&
        matchesBrand
      );
    });

    console.log(
      'All Products:',
      products.length
    );
    
    console.log(
      'Filtered Products:',
      filteredProducts.length
    );
    
    console.log(filteredProducts);

  return (
    <>
      <Navbar />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-10
          bg-gray-200
          min-h-screen
        "
      >
        <h1
          className="
            text-4xl
            font-bold
            text-center
            mb-10
          "
        >
          Smartphones
        </h1>

        {/* Search */}

        <input
          type="text"
          placeholder="Search smartphones..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="
            w-full
            border
            rounded-xl
            p-4
            mb-8
            focus:outline-none
            focus:ring-2
            focus:ring-black
          "
        />

        {/* Brands */}

        <div
          className="
            flex
            flex-wrap
            gap-3
            justify-center
            mb-10
          "
        >
          {brands.map((brand) => (
            <button
              key={brand.name}
              onClick={() =>
                navigate(
                  `/products?brand=${brand.name}`
                )
              }
              className={`
                flex
                flex-col
                items-center
                justify-center
                w-28
                h-28
                rounded-2xl
                transition-all
                duration-300
                ${
                  selectedBrand ===
                  brand.name
                    ? 'bg-black text-white shadow-xl'
                    : 'bg-white shadow-md hover:shadow-xl hover:-translate-y-1'
                }
              `}
            >
              {brand.name ===
              'All' ? (
                <span className="text-3xl mb-2">
                  🔥
                </span>
              ) : (
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="
                    h-14
                    w-14
                    object-contain
                    mb-2
                  "
                />
              )}

              <span className="font-medium">
                {brand.name}
              </span>
            </button>
          ))}
        </div>

        {/* Products */}

        <div
          className="
            grid
            sm:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;
