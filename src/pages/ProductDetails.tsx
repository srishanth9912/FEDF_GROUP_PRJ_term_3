
import {
  useState,
  useEffect,
} from 'react';

import { useParams } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

import {
  getAllProducts,
  getProductById,
} from '../services/productService';

import {
  fetchReviews,
} from '../services/apiService';

const ProductDetails = () => {
  const { id } = useParams();

  const product =
    getProductById(Number(id));

  const { addToCart } =
    useCart();

  const { addToWishlist } =
    useWishlist();

  const [reviews, setReviews] =
    useState<any[]>([]);

  const [loadingReviews,
    setLoadingReviews] =
    useState(true);

  const [reviewError,
    setReviewError] =
    useState('');

  const relatedProducts =
    getAllProducts()
      .filter(
        (item) =>
          item.id !== Number(id)
      )
      .slice(0, 4);

  useEffect(() => {
    const loadReviews =
      async () => {
        try {
          const data =
            await fetchReviews();

          setReviews(data);
        } catch {
          setReviewError(
            'Failed to load reviews'
          );
        } finally {
          setLoadingReviews(
            false
          );
        }
      };

    loadReviews();
  }, []);

  if (!product) {
    return (
      <>
        <Navbar />

        <div
          className="
            min-h-screen
            flex
            items-center
            justify-center
          "
        >
          <h1 className="text-3xl font-bold">
            Product Not Found
          </h1>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >
        {/* Product Section */}

        <div
          className="
            grid
            lg:grid-cols-2
            gap-16
            items-center
          "
        >
          {/* Product Image */}

          <div
            className="
              bg-white
              rounded-[32px]
              overflow-hidden
              shadow-lg
            "
          >
            <img
              src={product.image}
              alt={product.name}
              className="
                w-full
                h-[550px]
                object-cover
              "
            />
          </div>

          {/* Product Info */}

          <div>
            <span
              className="
                inline-block
                bg-green-100
                text-green-700
                px-5
                py-2
                rounded-full
                text-sm
                font-semibold
              "
            >
              ● In Stock
            </span>

            <p
              className="
                uppercase
                tracking-[5px]
                text-gray-500
                mt-6
              "
            >
              {product.brand}
            </p>

            <h1
              className="
                text-5xl
                md:text-6xl
                font-bold
                mt-3
              "
            >
              {product.name}
            </h1>

            <div
              className="
                flex
                items-center
                gap-3
                mt-5
              "
            >
              <span
                className="
                  text-yellow-500
                  text-xl
                "
              >
                ★★★★★
              </span>

              <span
                className="
                  text-gray-500
                "
              >
                128 Reviews
              </span>
            </div>

            <p
              className="
                text-5xl
                font-bold
                mt-8
              "
            >
              ₹{product.price}
            </p>

            <p
              className="
                text-gray-600
                text-lg
                leading-8
                mt-8
              "
            >
              {product.description}
            </p>

            <div
              className="
                flex
                gap-4
                mt-10
                flex-wrap
              "
            >
              <button
                aria-label="Add product to cart"
                onClick={() =>
                  addToCart(product)
                }
                className="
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
                Add To Cart
              </button>

              <button
                aria-label="Add product to wishlist"
                onClick={() =>
                  addToWishlist(
                    product
                  )
                }
                className="
                  border
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  hover:bg-gray-100
                  transition
                "
              >
                ❤️ Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Specifications */}

        <section className="mt-24">
          <h2
            className="
              text-4xl
              font-bold
              mb-10
            "
          >
            Specifications
          </h2>

          <div
            className="
              grid
              md:grid-cols-3
              gap-6
            "
          >
            {[
              [
                'Display',
                '6.7-inch OLED',
              ],
              [
                'Processor',
                'Flagship Chip',
              ],
              [
                'Camera',
                '48MP Triple Camera',
              ],
              [
                'Battery',
                '5000mAh',
              ],
              [
                'Storage',
                '256GB',
              ],
              ['RAM', '12GB'],
            ].map(
              ([title, value]) => (
                <div
                  key={title}
                  className="
                    bg-white
                    rounded-3xl
                    p-6
                    shadow-md
                  "
                >
                  <h3
                    className="
                      text-gray-500
                      mb-2
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      text-xl
                      font-semibold
                    "
                  >
                    {value}
                  </p>
                </div>
              )
            )}
          </div>
        </section>

        <section className="mt-24">
          <h2
            className="
              text-4xl
              font-bold
              mb-10
            "
          >
            Customer Reviews
          </h2>

          {loadingReviews ? (
            <div
              className="
                grid
                md:grid-cols-2
                gap-6
              "
            >
              {[...Array(4)].map(
                (_, index) => (
                  <div
                    key={index}
                    className="
                      bg-white
                      rounded-3xl
                      p-6
                      shadow-md
                    "
                  >
                    <div
                      className="
                        h-5
                        bg-gray-300
                        rounded
                        animate-pulse
                        mb-4
                      "
                    />

                    <div
                      className="
                        h-20
                        bg-gray-300
                        rounded
                        animate-pulse
                      "
                    />
                  </div>
                )
              )}
            </div>
          ) : reviewError ? (
            <p className="text-red-500">
              {reviewError}
            </p>
          ) : (
            <div
              className="
                grid
                md:grid-cols-2
                gap-6
              "
            >
              {reviews.map(
                (review) => (
                  <div
                    key={review.id}
                    className="
                      bg-white
                      rounded-3xl
                      p-6
                      shadow-md
                    "
                  >
                    <h3
                      className="
                        font-bold
                        mb-3
                      "
                    >
                      {review.user?.username}
                    </h3>

                    <p
                      className="
                        text-gray-600
                        leading-7
                      "
                    >
                      {review.body}
                    </p>
                  </div>
                )
              )}
            </div>
          )}
        </section>

        {/* Related Products */}

        <section
          className="
            mt-24
            py-10
          "
        >
          <h2
            className="
              text-4xl
              font-bold
              mb-10
            "
          >
            Related Products
          </h2>

          <div
            className="
              grid
              sm:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {relatedProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default ProductDetails;