
import React from 'react';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';
import type { Service, CartItem } from '../types';

interface ShopProps {
  cart: CartItem[];
  addToCart: (service: Service) => void;
}

export const Shop: React.FC<ShopProps> = ({ cart, addToCart }) => {
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-serif font-bold mb-4">Marketplace & Services</h2>
        <p className="text-slate-500 max-w-xl mx-auto">Investment in your health is the best investment you'll ever make. Browse our premium resources and plans.</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map(s => (
          <div key={s.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all">
            <div className="h-48 overflow-hidden relative">
              <img src={s.image} alt={s.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase text-emerald-600">
                {s.type}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2 group-hover:text-emerald-600 transition-colors">{s.name}</h3>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2">{s.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-slate-800">${s.price.toFixed(2)}</span>
                <button 
                  onClick={() => addToCart(s)}
                  className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-emerald-600 transition-colors"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="mt-20 p-8 bg-slate-100 rounded-3xl border border-slate-200">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <ShoppingCart size={24} /> Your Selection
          </h3>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-xs text-slate-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xl font-bold">Total:</span>
              <span className="text-3xl font-serif font-bold text-emerald-600">${cartTotal.toFixed(2)}</span>
            </div>
            <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold mt-6 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
              Proceed to Secure Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
