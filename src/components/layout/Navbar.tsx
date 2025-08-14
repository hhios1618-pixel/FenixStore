"use client";

import { useState } from "react";
import { Search, ShoppingCart, User, Menu, X, Heart } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Colores ajustados al logo
  const BRAND_YELLOW = "#FFCC32";      // Amarillo exacto del logo
  const BRAND_YELLOW_SOFT = "#FFD95C"; // Amarillo claro para barra categorías
  const BRAND_BLUE = "#1E3A8A";        // Azul institucional

  const categories = [
    "Electrónicos",
    "Moda",
    "Hogar",
    "Deportes",
    "Libros",
    "Belleza",
    "Juguetes",
    "Automóvil",
  ];

  return (
    <nav className="sticky top-0 z-50 shadow-lg" style={{ backgroundColor: BRAND_YELLOW }}>
      {/* Top Bar */}
      <div className="text-blue-900/80 text-xs sm:text-sm" style={{ backgroundColor: BRAND_YELLOW }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span>📞 +1 (555) 123-4567</span>
              <span>📧 info@fenixstore.com</span>
            </div>
            <div className="hidden sm:flex gap-x-4">
              <span>🚚 Envío gratis en compras +$50</span>
              <span>💳 Hasta 12 cuotas sin interés</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BRAND_YELLOW }}>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="/" aria-label="Fénix Store" className="flex items-center">
            <img
              src="/LogoFenix.png"
              alt="Fénix Store"
              className="h-20 w-auto" // altura aumentada
              loading="eager"
            />
          </a>

          {/* Search Bar */}
          <div className="mx-8 hidden w-full max-w-2xl flex-1 md:flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar productos, marcas y más..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-yellow-300 bg-white/95 px-4 py-2 pl-10 pr-12 placeholder-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <button
                className="absolute right-2 top-1 rounded-full px-4 py-1.5 text-white transition-colors hover:bg-blue-800"
                style={{ backgroundColor: BRAND_BLUE }}
              >
                Buscar
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="hidden items-center space-x-6 md:flex">
            <button className="flex flex-col items-center text-blue-900 transition-colors hover:text-blue-800">
              <Heart className="h-6 w-6" />
              <span className="text-xs">Favoritos</span>
            </button>
            <button className="flex flex-col items-center text-blue-900 transition-colors hover:text-blue-800">
              <User className="h-6 w-6" />
              <span className="text-xs">Mi Cuenta</span>
            </button>
            <button className="relative flex flex-col items-center text-blue-900 transition-colors hover:text-blue-800">
              <ShoppingCart className="h-6 w-6" />
              <span className="text-xs">Carrito</span>
              <span
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-xs text-white"
                style={{ backgroundColor: BRAND_BLUE }}
              >
                3
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900 transition-colors hover:text-blue-800"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="border-t" style={{ backgroundColor: BRAND_YELLOW_SOFT, borderColor: "#E6B800" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hidden items-center justify-center space-x-8 py-3 md:flex">
            {categories.map((category) => (
              <button key={category} className="group relative font-medium text-blue-900 transition-colors">
                {category}
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-0 transition-all group-hover:w-full"
                  style={{ backgroundColor: BRAND_BLUE }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
