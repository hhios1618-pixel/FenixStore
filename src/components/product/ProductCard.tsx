import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Eye, Zap } from 'lucide-react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onAddToWishlist }) => {
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const {
    id,
    name,
    price,
    originalPrice,
    rating,
    reviews,
    image,
    isNew,
    isBestSeller
  } = product;

  const discountPercentage = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleAddToWishlist = () => {
    setIsLiked(!isLiked);
    if (onAddToWishlist) {
      onAddToWishlist(product);
    }
  };

  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col space-y-1">
        {isNew && (
          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            Nuevo
          </span>
        )}
        {isBestSeller && (
          <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center">
            <Zap className="h-3 w-3 mr-1" />
            Best Seller
          </span>
        )}
        {discountPercentage > 0 && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            -{discountPercentage}%
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <button
        onClick={handleAddToWishlist}
        className="absolute top-3 right-3 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all duration-300"
      >
        <Heart
          className={`h-5 w-5 transition-colors ${
            isLiked ? 'text-red-500 fill-current' : 'text-gray-600'
          }`}
        />
      </button>

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay Actions */}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center space-x-3 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Eye className="h-5 w-5" />
          </button>
          <button 
            onClick={handleAddToCart}
            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({reviews})</span>
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-500 transition-colors">
          {name}
        </h3>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-red-500">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={handleAddToCart}
          className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-red-500 transition-colors duration-300 flex items-center justify-center space-x-2 group"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Agregar al Carrito</span>
        </button>
      </div>

      {/* Quick Actions on Hover */}
      <div className={`absolute bottom-4 left-4 right-4 transition-all duration-300 ${
        isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 flex justify-between items-center">
          <button className="text-sm text-gray-700 hover:text-red-500 transition-colors">
            Comparar
          </button>
          <button className="text-sm text-gray-700 hover:text-red-500 transition-colors">
            Vista Rápida
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

