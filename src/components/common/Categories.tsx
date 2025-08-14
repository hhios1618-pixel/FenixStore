import React from 'react';
import { 
  Smartphone, 
  Shirt, 
  Home, 
  Dumbbell, 
  Book, 
  Sparkles, 
  Baby, 
  Car,
  Gamepad2,
  Music,
  Camera,
  Watch
} from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Electrónicos',
      icon: <Smartphone className="h-8 w-8" />,
      count: '2,450+ productos',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 2,
      name: 'Moda',
      icon: <Shirt className="h-8 w-8" />,
      count: '3,200+ productos',
      color: 'from-pink-500 to-pink-600',
      hoverColor: 'hover:from-pink-600 hover:to-pink-700'
    },
    {
      id: 3,
      name: 'Hogar',
      icon: <Home className="h-8 w-8" />,
      count: '1,800+ productos',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 4,
      name: 'Deportes',
      icon: <Dumbbell className="h-8 w-8" />,
      count: '950+ productos',
      color: 'from-orange-500 to-orange-600',
      hoverColor: 'hover:from-orange-600 hover:to-orange-700'
    },
    {
      id: 5,
      name: 'Libros',
      icon: <Book className="h-8 w-8" />,
      count: '5,600+ productos',
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    },
    {
      id: 6,
      name: 'Belleza',
      icon: <Sparkles className="h-8 w-8" />,
      count: '1,200+ productos',
      color: 'from-rose-500 to-rose-600',
      hoverColor: 'hover:from-rose-600 hover:to-rose-700'
    },
    {
      id: 7,
      name: 'Bebés',
      icon: <Baby className="h-8 w-8" />,
      count: '800+ productos',
      color: 'from-yellow-500 to-yellow-600',
      hoverColor: 'hover:from-yellow-600 hover:to-yellow-700'
    },
    {
      id: 8,
      name: 'Automóvil',
      icon: <Car className="h-8 w-8" />,
      count: '650+ productos',
      color: 'from-gray-500 to-gray-600',
      hoverColor: 'hover:from-gray-600 hover:to-gray-700'
    },
    {
      id: 9,
      name: 'Gaming',
      icon: <Gamepad2 className="h-8 w-8" />,
      count: '1,100+ productos',
      color: 'from-indigo-500 to-indigo-600',
      hoverColor: 'hover:from-indigo-600 hover:to-indigo-700'
    },
    {
      id: 10,
      name: 'Música',
      icon: <Music className="h-8 w-8" />,
      count: '750+ productos',
      color: 'from-teal-500 to-teal-600',
      hoverColor: 'hover:from-teal-600 hover:to-teal-700'
    },
    {
      id: 11,
      name: 'Fotografía',
      icon: <Camera className="h-8 w-8" />,
      count: '420+ productos',
      color: 'from-cyan-500 to-cyan-600',
      hoverColor: 'hover:from-cyan-600 hover:to-cyan-700'
    },
    {
      id: 12,
      name: 'Relojes',
      icon: <Watch className="h-8 w-8" />,
      count: '380+ productos',
      color: 'from-amber-500 to-amber-600',
      hoverColor: 'hover:from-amber-600 hover:to-amber-700'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explora por Categorías
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encuentra exactamente lo que buscas navegando por nuestras categorías organizadas
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`group cursor-pointer bg-gradient-to-br ${category.color} ${category.hoverColor} rounded-xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}
            >
              <div className="text-center">
                {/* Icon */}
                <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                
                {/* Category Name */}
                <h3 className="font-semibold text-lg mb-2 group-hover:text-white transition-colors">
                  {category.name}
                </h3>
                
                {/* Product Count */}
                <p className="text-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  {category.count}
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
            Ver Todas las Categorías
          </button>
        </div>

        {/* Popular Searches */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Búsquedas Populares</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'iPhone 15', 'MacBook', 'Nike', 'Samsung TV', 'PlayStation 5', 
              'AirPods', 'Adidas', 'iPad', 'Gaming Chair', 'Smartwatch'
            ].map((search, index) => (
              <button
                key={index}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm transition-colors duration-300"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

