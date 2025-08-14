import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Product, Category } from '../../types';
import electronicsDemo from '../../assets/electronics-demo.jpg';
import fashionDemo from '../../assets/fashion-demo.jpg';
import clothingDemo from '../../assets/clothing-demo.jpeg';

const FeaturedProducts: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories: Category[] = [
    { id: 'todos', name: 'Todos', count: '24' },
    { id: 'electronics', name: 'Electrónicos', count: '8' },
    { id: 'fashion', name: 'Moda', count: '12' },
    { id: 'home', name: 'Hogar', count: '6' },
    { id: 'sports', name: 'Deportes', count: '4' }
  ];

  const products: Product[] = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max 256GB',
      price: 1299,
      originalPrice: 1499,
      rating: 4.8,
      reviews: 324,
      image: electronicsDemo,
      category: 'electronics',
      isNew: true,
      isBestSeller: false
    },
    {
      id: 2,
      name: 'MacBook Air M2 13" 512GB',
      price: 1399,
      originalPrice: 1599,
      rating: 4.9,
      reviews: 156,
      image: electronicsDemo,
      category: 'electronics',
      isNew: false,
      isBestSeller: true
    },
    {
      id: 3,
      name: 'Vestido Elegante de Noche',
      price: 89,
      originalPrice: 129,
      rating: 4.6,
      reviews: 89,
      image: fashionDemo,
      category: 'fashion',
      isNew: true,
      isBestSeller: false
    },
    {
      id: 4,
      name: 'Conjunto Deportivo Premium',
      price: 65,
      originalPrice: 95,
      rating: 4.7,
      reviews: 203,
      image: clothingDemo,
      category: 'fashion',
      isNew: false,
      isBestSeller: true
    },
    {
      id: 5,
      name: 'Samsung Galaxy S24 Ultra',
      price: 1199,
      originalPrice: 1399,
      rating: 4.8,
      reviews: 267,
      image: electronicsDemo,
      category: 'electronics',
      isNew: true,
      isBestSeller: false
    },
    {
      id: 6,
      name: 'Chaqueta de Cuero Premium',
      price: 199,
      originalPrice: 299,
      rating: 4.5,
      reviews: 78,
      image: fashionDemo,
      category: 'fashion',
      isNew: false,
      isBestSeller: false
    },
    {
      id: 7,
      name: 'AirPods Pro 2da Generación',
      price: 249,
      originalPrice: 299,
      rating: 4.9,
      reviews: 445,
      image: electronicsDemo,
      category: 'electronics',
      isNew: false,
      isBestSeller: true
    },
    {
      id: 8,
      name: 'Zapatillas Running Elite',
      price: 159,
      originalPrice: 199,
      rating: 4.7,
      reviews: 312,
      image: clothingDemo,
      category: 'sports',
      isNew: true,
      isBestSeller: false
    }
  ];

  const filteredProducts = activeCategory === 'todos' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const handleAddToCart = (product: Product) => {
    console.log('Agregando al carrito:', product);
    // Aquí se implementaría la lógica del carrito
  };

  const handleAddToWishlist = (product: Product) => {
    console.log('Agregando a favoritos:', product);
    // Aquí se implementaría la lógica de favoritos
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Productos Destacados
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra selección de productos más populares con las mejores ofertas y calidad garantizada
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id.toString())}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-red-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category.name}
              <span className="ml-2 text-sm opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
            />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
            Ver Más Productos
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

