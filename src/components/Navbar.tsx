
import React from 'react';
import { ShoppingCart, User, Leaf } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onNavigate: (page: string) => void;
  activePage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onNavigate, activePage }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <Leaf className="text-emerald-600 w-8 h-8" />
            <span className="text-xl font-serif font-bold tracking-tight text-slate-800">VITALITY</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            {['home', 'shop', 'booking'].map((page) => (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={`hover:text-emerald-600 transition-colors uppercase tracking-widest ${
                  activePage === page ? 'text-emerald-600 border-b-2 border-emerald-600' : ''
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-600 hover:text-emerald-600 transition-colors">
              <User size={20} />
            </button>
            <button 
              className="relative p-2 text-slate-600 hover:text-emerald-600 transition-colors"
              onClick={() => onNavigate('shop')}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
