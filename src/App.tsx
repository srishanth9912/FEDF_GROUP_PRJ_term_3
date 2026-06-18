import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';

import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (

    <div
      className="
      min-h-screen
      bg-[#F5F5F7]
      "
    >
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <AppRoutes />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;