import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductCard from './ProductCard';

import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';

const product = {
  id: 1,
  name: 'iPhone 15',
  brand: 'Apple',
  price: 79999,
  image: 'test.jpg',
  description: 'Test Phone',
};

test('renders product name', () => {
  render(
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <ProductCard product={product} />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );

  expect(
    screen.getByText('iPhone 15')
  ).toBeInTheDocument();
});