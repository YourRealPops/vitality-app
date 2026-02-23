
import React from 'react';
import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="text-emerald-500 w-8 h-8" />
            <span className="text-2xl font-serif font-bold tracking-tight text-white uppercase">VITALITY</span>
          </div>
          <p className="max-w-md text-slate-400 mb-8 leading-relaxed">
            We provide science-backed nutrition guidance and professional coaching for individuals who are ready to take their health into their own hands.
          </p>
          <div className="flex gap-4">
            <button className="bg-slate-800 p-3 rounded-xl hover:bg-emerald-600 transition-colors"><Instagram size={20} /></button>
            <button className="bg-slate-800 p-3 rounded-xl hover:bg-emerald-600 transition-colors"><Twitter size={20} /></button>
            <button className="bg-slate-800 p-3 rounded-xl hover:bg-emerald-600 transition-colors"><Facebook size={20} /></button>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Digital Guides</button></li>
            <li><button onClick={() => onNavigate('booking')} className="hover:text-white transition-colors">1-on-1 Coaching</button></li>
            <li><button onClick={() => onNavigate('booking')} className="hover:text-white transition-colors">Online Consultation</button></li>
            <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Meal Planning</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><button className="hover:text-white transition-colors">About Us</button></li>
            <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
            <li><button className="hover:text-white transition-colors">Contact Support</button></li>
            <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 mt-16 pt-8 text-center text-xs tracking-widest uppercase">
        © 2024 Vitality Nutrition & Coaching. All rights reserved.
      </div>
    </footer>
  );
};
