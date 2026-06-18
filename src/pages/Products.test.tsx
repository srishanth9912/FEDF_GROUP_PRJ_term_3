import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

import Products from './Products';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';

test('products page renders', () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Products />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );

  expect(
    screen.getByPlaceholderText(
      'Search smartphones...'
    )
  ).toBeInTheDocument();
});