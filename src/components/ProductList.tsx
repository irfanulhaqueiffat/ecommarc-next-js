import { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../App';
import { Button } from './ui/button';

interface ProductListProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  searchQuery: string;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    category: 'Electronics',
    rating: 4.5,
    reviews: 234,
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 199.99,
    description: 'Fitness tracker with heart rate monitor and GPS functionality.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    category: 'Electronics',
    rating: 4.3,
    reviews: 189,
  },
  {
    id: '3',
    name: 'Leather Backpack',
    price: 89.99,
    description: 'Stylish genuine leather backpack with laptop compartment.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    category: 'Fashion',
    rating: 4.7,
    reviews: 156,
  },
  {
    id: '4',
    name: 'Running Shoes',
    price: 129.99,
    description: 'Comfortable running shoes with advanced cushioning technology.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    category: 'Fashion',
    rating: 4.6,
    reviews: 312,
  },
  {
    id: '5',
    name: 'Coffee Maker',
    price: 149.99,
    description: 'Programmable coffee maker with built-in grinder and thermal carafe.',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&q=80',
    category: 'Home',
    rating: 4.4,
    reviews: 278,
  },
  {
    id: '6',
    name: 'Yoga Mat',
    price: 34.99,
    description: 'Non-slip eco-friendly yoga mat with carrying strap.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80',
    category: 'Sports',
    rating: 4.8,
    reviews: 421,
  },
  {
    id: '7',
    name: 'Desk Lamp',
    price: 59.99,
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80',
    category: 'Home',
    rating: 4.5,
    reviews: 167,
  },
  {
    id: '8',
    name: 'Bluetooth Speaker',
    price: 69.99,
    description: 'Portable waterproof speaker with 360-degree sound.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80',
    category: 'Electronics',
    rating: 4.6,
    reviews: 298,
  },
  {
    id: '9',
    name: 'Sunglasses',
    price: 119.99,
    description: 'Polarized sunglasses with UV protection and stylish design.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80',
    category: 'Fashion',
    rating: 4.4,
    reviews: 143,
  },
  {
    id: '10',
    name: 'Water Bottle',
    price: 24.99,
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80',
    category: 'Sports',
    rating: 4.7,
    reviews: 389,
  },
  {
    id: '11',
    name: 'Laptop Stand',
    price: 49.99,
    description: 'Adjustable aluminum laptop stand for ergonomic working.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80',
    category: 'Electronics',
    rating: 4.5,
    reviews: 201,
  },
  {
    id: '12',
    name: 'Cookware Set',
    price: 199.99,
    description: 'Non-stick 10-piece cookware set with glass lids.',
    image: 'https://images.unsplash.com/photo-1584990347449-39b0e174de47?w=500&q=80',
    category: 'Home',
    rating: 4.6,
    reviews: 245,
  },
];

const categories = ['all', 'Electronics', 'Fashion', 'Home', 'Sports'];

export function ProductList({
  onViewProduct,
  onAddToCart,
  searchQuery,
  selectedCategory,
  onCategoryChange,
}: ProductListProps) {
  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
        <h1 className="text-3xl mb-2">Welcome to ShopHub</h1>
        <p>Discover amazing products at unbeatable prices</p>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => onCategoryChange(category)}
            className="capitalize whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewProduct={onViewProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500">No products found matching your search.</p>
        </div>
      )}
    </div>
  );
}
