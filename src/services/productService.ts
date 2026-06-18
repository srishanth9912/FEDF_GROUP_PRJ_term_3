import type { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    price: 149999,
    image:
      'https://image.cdn.shpy.in/301826/1-1708521332360.jpeg?format=webp',
    description:
      'Apple flagship smartphone with A18 Pro chip and premium design.',
  },

  {
    id: 2,
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 129999,
    image:
      'https://i0.wp.com/cliktodeal.com/wp-content/uploads/2025/03/S24-ultra.png?fit=990%2C826&ssl=1',
    description:
      'Samsung flagship smartphone with AI features and powerful camera.',
  },

  {
    id: 3,
    name: 'OnePlus 13',
    brand: 'OnePlus',
    price: 69999,
    image:
      'https://aspireinnovate.in/cdn/shop/files/be_b1071c82-9b15-441f-bb8b-750f27ccfdf7_1080x1080.jpg?v=1747914026',
    description:
      'Fast and smooth smartphone with flagship performance.',
  },

  {
    id: 4,
    name: 'Google Pixel 9',
    brand: 'Google',
    price: 79999,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVb1I7btJ2m-AUdhNhwRcW-LZFrKJwKBjYNqvH9_dE-A&s=10',
    description:
      'Google AI powered smartphone with excellent camera quality.',
  },

  {
    id: 5,
    name: 'iPhone 15',
    brand: 'Apple',
    price: 79999,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkf4c_IB2pt8W2B3GcqtYkHOY4Y5uOWSJFmd094ER3dg&s=10',
    description:
      'Powerful Apple smartphone with beautiful OLED display.',
  },

  {
    id: 6,
    name: 'Galaxy Z Fold',
    brand: 'Samsung',
    price: 159999,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaqOcKJJKN5EMlVh5agvYCxRdm9H__gjLl8REjYHGqrQ&s=10',
    description:
      'Premium foldable smartphone with multitasking capabilities.',
  },

  {
    id: 7,
    name: 'OnePlus Open',
    brand: 'OnePlus',
    price: 139999,
    image:
      'https://static0.anpoimages.com/wordpress/wp-content/uploads/wm/2023/10/oneplus-open-review-27.jpg?w=1600&h=900&fit=crop',
    description:
      'Foldable flagship phone from OnePlus.',
  },

  {
    id: 8,
    name: 'Pixel Fold',
    brand: 'Google',
    price: 149999,
    image:
      'https://media.wired.com/photos/6453efc6daed59ebbf4608a7/1:1/w_1800,h_1800,c_limit/Google-Pixel-Fold-News-Gear.jpg',
    description:
      'Google foldable phone with AI integration.',
  },

  {
    id: 9,
    name: 'iPhone 14',
    brand: 'Apple',
    price: 69999,
    image:
      'https://www.apple.com/newsroom/images/product/iphone/geo/Apple-iPhone-14-iPhone-14-Plus-hero-220907-geo_Full-Bleed-Image.jpg.large.jpg',
    description:
      'Reliable Apple smartphone with premium build quality.',
  },

  {
    id: 10,
    name: 'Galaxy A55',
    brand: 'Samsung',
    price: 39999,
    image:
      'https://www.dxomark.com/wp-content/uploads/medias/post-167690/Samsung-Galaxy-A55-5G_Yoast-image-packshot-review.jpg',
    description:
      'Mid-range Samsung phone with great value.',
  },

  {
    id: 11,
    name: 'OnePlus Nord 5',
    brand: 'OnePlus',
    price: 29999,
    image:
      'https://www.oneplus.in/content/dam/oneplus/2025/product-station/nord-5/assets/images-kv-phone-mo-1-95-ccea41.png.webp',
    description:
      'Affordable smartphone with excellent performance.',
  },

  {
    id: 12,
    name: 'Pixel 8a',
    brand: 'Google',
    price: 44999,
    image:
      'https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1716995174-pixel-8a-lead-square-665743a126034.jpg?crop=1xw:1xh;center,top&resize=980:*',
    description:
      'Budget-friendly Pixel phone with AI features.',
  },
];

export const getAllProducts = () => {
  const adminProducts =
    localStorage.getItem(
      'adminProducts'
    );

  const extraProducts =
    adminProducts
      ? JSON.parse(adminProducts)
      : [];

  return [
    ...products,
    ...extraProducts,
  ];
};

export const getProductById = (
  id: number
) => {
  return getAllProducts().find(
    (product) =>
      product.id === id
  );
};

export const getProductsByBrand = (
  brand: string
) => {
  return getAllProducts().filter(
    (product) =>
      product.brand === brand
  );
};