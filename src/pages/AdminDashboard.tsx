import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import type { Product } from '../types/Product';

const AdminDashboard = () => {
  const [products, setProducts] =
    useState<Product[]>(() => {
      const stored =
        localStorage.getItem(
          'adminProducts'
        );

      return stored
        ? JSON.parse(stored)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      'adminProducts',
      JSON.stringify(products)
    );
  }, [products]);

  const [name, setName] =
    useState('');

  const [brand, setBrand] =
    useState('');

  const [price, setPrice] =
    useState('');

  const [image, setImage] =
    useState('');

  const [description, setDescription] =
    useState('');

  const addProduct = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const newProduct: Product = {
      id: Date.now(),
      name,
      brand,
      price: Number(price),
      image,
      description,
    };

    setProducts([
      ...products,
      newProduct,
    ]);

    setName('');
    setBrand('');
    setPrice('');
    setImage('');
    setDescription('');
  };

  const deleteProduct = (
    id: number
  ) => {
    const updatedProducts =
      products.filter(
        (product) =>
          product.id !== id
      );

    setProducts(
      updatedProducts
    );

    localStorage.setItem(
      'adminProducts',
      JSON.stringify(
        updatedProducts
      )
    );
  };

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
          "
        >
          Admin Dashboard
        </h1>

        <div
          className="
            grid
            lg:grid-cols-3
            gap-8
          "
        >
          {/* Add Product Form */}

          <div
            className="
              lg:col-span-1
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
              Add Product
            </h2>

            <form
              onSubmit={addProduct}
              className="
                space-y-4
              "
            >
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                "
                required
              />

              <input
                type="text"
                placeholder="Brand"
                value={brand}
                onChange={(e) =>
                  setBrand(
                    e.target.value
                  )
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                "
                required
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) =>
                  setPrice(
                    e.target.value
                  )
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                "
                required
              />

              <input
                type="text"
                placeholder="Image URL"
                value={image}
                onChange={(e) =>
                  setImage(
                    e.target.value
                  )
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                "
                required
              />

              <textarea
                rows={4}
                placeholder="Description"
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                className="
                  w-full
                  border
                  p-3
                  rounded-xl
                "
                required
              />

              <button
                type="submit"
                className="
                  w-full
                  bg-black
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-gray-800
                  transition
                "
              >
                Add Product
              </button>
            </form>
          </div>

          {/* Product List */}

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
              Product List
            </h2>

            {products.length === 0 ? (
              <p
                className="
                  text-gray-500
                "
              >
                No products added.
              </p>
            ) : (
              <div
                className="
                  space-y-4
                "
              >
                {products.map(
                  (product) => (
                    <div
                      key={
                        product.id
                      }
                      className="
                        flex
                        items-center
                        justify-between
                        border
                        rounded-xl
                        p-4
                      "
                    >
                      <div>
                        <h3
                          className="
                            font-bold
                          "
                        >
                          {
                            product.name
                          }
                        </h3>

                        <p
                          className="
                            text-gray-500
                          "
                        >
                          {
                            product.brand
                          }
                        </p>

                        <p
                          className="
                            font-semibold
                            mt-1
                          "
                        >
                          ₹
                          {
                            product.price
                          }
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          deleteProduct(
                            product.id
                          )
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Delete
                      </button>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AdminDashboard;