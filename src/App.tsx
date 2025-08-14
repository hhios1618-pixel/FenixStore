import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import Categories from './components/common/Categories';
import FeaturedProducts from './components/product/FeaturedProducts';
import Footer from './components/layout/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
};

export default App;
