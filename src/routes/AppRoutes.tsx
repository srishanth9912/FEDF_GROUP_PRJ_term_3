import {
  Routes,
  Route,
} from 'react-router-dom';

import {
  lazy,
  Suspense,
} from 'react';

import ProtectedRoute from './ProtectedRoute';

const Home = lazy(() =>
  import('../pages/Home')
);

const Products = lazy(() =>
  import('../pages/Products')
);

const ProductDetails = lazy(() =>
  import('../pages/ProductDetails')
);

const Cart = lazy(() =>
  import('../pages/Cart')
);

const Wishlist = lazy(() =>
  import('../pages/Wishlist')
);

const Login = lazy(() =>
  import('../pages/Login')
);

const Checkout = lazy(() =>
  import('../pages/Checkout')
);

const AdminDashboard = lazy(() =>
  import('../pages/AdminDashboard')
);

const Success = lazy(() =>
  import('../pages/Success')
);

const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <div
          className="
            min-h-screen
            flex
            items-center
            justify-center
            text-2xl
            font-semibold
          "
        >
          Loading...
        </div>
      }
    >
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/success"
          element={<Success />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;