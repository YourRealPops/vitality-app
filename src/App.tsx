
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AIAdvisor } from './components/AIAdvisor';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Booking } from './pages/Booking';
import type { Service, CartItem } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (service: Service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) {
        return prev.map(item => item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...service, quantity: 1 }];
    });
    // Visual feedback
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg z-[60] animate-page-in';
    notification.innerText = `🛒 Added ${service.name} to cart`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  };

  const handleBookingComplete = () => {
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onNavigate={navigateTo} 
        activePage={activePage}
      />
      
      <main className="flex-1">
        <div className="animate-page-in">
          {activePage === 'home' && <Home onNavigate={navigateTo} />}
          {activePage === 'shop' && <Shop cart={cart} addToCart={addToCart} />}
          {activePage === 'booking' && <Booking onComplete={handleBookingComplete} />}
        </div>
      </main>

      <Footer onNavigate={navigateTo} />

      <AIAdvisor />
    </div>
  );
};

export default App;
