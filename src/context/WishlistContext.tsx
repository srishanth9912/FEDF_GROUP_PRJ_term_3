import {
    createContext,
    useContext,
    useEffect,
    useState,
  } from 'react';
  
  import type { ReactNode } from 'react';
  import type { Product } from '../types/Product';
  
  interface WishlistContextType {
    wishlistItems: Product[];
  
    addToWishlist: (
      product: Product
    ) => void;
  
    removeFromWishlist: (
      id: number
    ) => void;
  
    isInWishlist: (
      id: number
    ) => boolean;
  }
  
  const WishlistContext =
    createContext<
      WishlistContextType | undefined
    >(undefined);
  
  export const WishlistProvider = ({
    children,
  }: {
    children: ReactNode;
  }) => {
    const [
      wishlistItems,
      setWishlistItems,
    ] = useState<Product[]>(() => {
      const stored =
        localStorage.getItem(
          'wishlist'
        );
  
      return stored
        ? JSON.parse(stored)
        : [];
    });
  
    useEffect(() => {
      localStorage.setItem(
        'wishlist',
        JSON.stringify(
          wishlistItems
        )
      );
    }, [wishlistItems]);
  
    const addToWishlist = (
      product: Product
    ) => {
      setWishlistItems((prev) => {
        const exists =
          prev.some(
            (item) =>
              item.id === product.id
          );
  
        if (exists) {
          return prev;
        }
  
        return [...prev, product];
      });
    };
  
    const removeFromWishlist = (
      id: number
    ) => {
      setWishlistItems((prev) =>
        prev.filter(
          (item) => item.id !== id
        )
      );
    };
  
    const isInWishlist = (
      id: number
    ) => {
      return wishlistItems.some(
        (item) => item.id === id
      );
    };
  
    return (
      <WishlistContext.Provider
        value={{
          wishlistItems,
          addToWishlist,
          removeFromWishlist,
          isInWishlist,
        }}
      >
        {children}
      </WishlistContext.Provider>
    );
  };
  
  export const useWishlist = () => {
    const context =
      useContext(
        WishlistContext
      );
  
    if (!context) {
      throw new Error(
        'useWishlist must be used within WishlistProvider'
      );
    }
  
    return context;
  };