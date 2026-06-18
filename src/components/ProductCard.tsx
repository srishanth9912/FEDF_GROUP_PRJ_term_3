import { Link } from 'react-router-dom';

import type { Product } from '../types/Product';
import { memo } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({
  product,
}: ProductCardProps) => {
  const {
    cartItems,
    addToCart,
  } = useCart();

  const {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const isInCart =
    cartItems.some(
      (item) =>
        item.id === product.id
    );

  const isWishlisted =
    wishlistItems.some(
      (item) =>
        item.id === product.id
    );

  return (
    <div
      className="
        bg-white
        rounded-[32px]
        overflow-hidden
        shadow-sm
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-500
      "
    >
      {/* Image */}

      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="
            h-72
            w-full
            object-cover
            hover:scale-105
            transition-transform
            duration-500
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">
        <p
          className="
            uppercase
            tracking-[3px]
            text-xs
            text-gray-500
            mb-2
          "
        >
          {product.brand}
        </p>

        <h2
          className="
            text-2xl
            font-bold
            text-gray-900
            mb-3
          "
        >
          {product.name}
        </h2>

        <p
          className="
            text-3xl
            font-bold
            text-black
            mb-4
          "
        >
          ₹{product.price}
        </p>

        <p
          className="
            text-gray-500
            text-sm
            leading-6
            mb-6
          "
        >
          {product.description}
        </p>

        {/* Buttons */}

        <div
          className="
            flex
            gap-3
          "
        >
          <button
            aria-label="Add product to cart"
            onClick={() =>
              addToCart(product)
            }
            disabled={isInCart}
            className={`
              flex-1
              py-3
              rounded-full
              font-medium
              transition-all
              duration-300

              ${
                isInCart
                  ? `
                    bg-white
                    text-black
                    border
                    border-black
                  `
                  : `
                    bg-black
                    text-white
                    hover:bg-gray-800
                  `
              }
            `}
          >
            {isInCart
              ? '✓ Added'
              : 'Add To Cart'}
          </button>

          <button
            aria-label="Add or remove wishlist item"
            onClick={() => {
              if (isWishlisted) {
                removeFromWishlist(
                  product.id
                );
              } else {
                addToWishlist(product);
              }
            }}
            className={`
              px-5
              rounded-full
              border
              transition-all
              duration-300

              ${
                isWishlisted
                  ? `
                    bg-black
                    text-white
                    border-black
                  `
                  : `
                    bg-white
                    text-black
                    border-gray-300
                    hover:bg-gray-100
                  `
              }
            `}
          >
            {isWishlisted
              ? '♥'
              : '♡'}
          </button>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="
            block
            text-center
            mt-4
            border
            border-gray-300
            py-3
            rounded-full
            hover:bg-gray-100
            transition
          "
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default memo(ProductCard);