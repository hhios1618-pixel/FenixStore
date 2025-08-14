import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Zap, Shield, Truck } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Mega Sale 2024",
      subtitle: "Hasta 70% de descuento",
      description: "En productos seleccionados de tecnología y moda",
      buttonText: "Comprar Ahora",
      background: "bg-gradient-to-r from-red-600 via-red-500 to-orange-500",
      image: "🛍️"
    },
    {
      id: 2,
      title: "Nuevos Productos",
      subtitle: "Lo último en tecnología",
      description: "Descubre las últimas innovaciones en electrónicos",
      buttonText: "Ver Productos",
      background: "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800",
      image: "📱"
    },
    {
      id: 3,
      title: "Envío Gratis",
      subtitle: "En compras superiores a $50",
      description: "Recibe tus productos en la comodidad de tu hogar",
      buttonText: "Aprovechar",
      background: "bg-gradient-to-r from-green-600 via-teal-600 to-blue-600",
      image: "🚚"
    }
  ];

  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Envío Gratis",
      description: "En compras +$50"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Compra Segura",
      description: "Protección garantizada"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Entrega Rápida",
      description: "24-48 horas"
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Calidad Premium",
      description: "Productos verificados"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative">
      {/* Main Hero Slider */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div className={`h-full ${slide.background} flex items-center justify-center relative overflow-hidden`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 text-6xl animate-bounce">{slide.image}</div>
                <div className="absolute top-20 right-20 text-4xl animate-pulse">✨</div>
                <div className="absolute bottom-20 left-20 text-5xl animate-spin">⭐</div>
                <div className="absolute bottom-10 right-10 text-6xl animate-bounce">{slide.image}</div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
                <div className="max-w-3xl mx-auto">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
                    {slide.title}
                  </h1>
                  <h2 className="text-2xl md:text-4xl font-semibold mb-6 animate-fade-in-delay">
                    {slide.subtitle}
                  </h2>
                  <p className="text-lg md:text-xl mb-8 opacity-90 animate-fade-in-delay-2">
                    {slide.description}
                  </p>
                  <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg animate-fade-in-delay-3">
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-red-500 mb-4 flex justify-center group-hover:text-red-600 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-white font-semibold text-lg">
              🎉 ¡Oferta especial! Usa el código <span className="bg-white text-orange-500 px-2 py-1 rounded font-bold">FENIX20</span> y obtén 20% de descuento adicional
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

