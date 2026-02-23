
import React from 'react';
import { Activity, FileText, Calendar as CalendarIcon } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/fruit/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Nurture Your Body, <br/>Transform Your Life.
          </h1>
          <p className="text-xl text-slate-100 mb-10 font-light tracking-wide max-w-2xl mx-auto">
            Science-backed nutrition coaching and resources to help you reach your peak performance and wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('booking')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
            >
              Book Consultation
            </button>
            <button 
              onClick={() => onNavigate('shop')}
              className="bg-white hover:bg-slate-100 text-slate-800 px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
            >
              Explore Guides
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 py-10">
        <div className="text-center p-8 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
          <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Activity className="text-emerald-600" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Custom Coaching</h3>
          <p className="text-slate-500 leading-relaxed">Personalized plans that adapt to your lifestyle, biology, and specific health goals.</p>
        </div>
        <div className="text-center p-8 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
          <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="text-emerald-600" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Expert Resources</h3>
          <p className="text-slate-500 leading-relaxed">Downloadable guides, meal plans, and recipe books curated by certified nutritionists.</p>
        </div>
        <div className="text-center p-8 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
          <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CalendarIcon className="text-emerald-600" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Seamless Booking</h3>
          <p className="text-slate-500 leading-relaxed">Manage your health journey with easy online booking for physical and virtual visits.</p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-emerald-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-10 text-left">
            {[1, 2].map(i => (
              <div key={i} className="bg-emerald-800/50 p-8 rounded-3xl border border-emerald-700/50">
                <p className="text-lg italic mb-6">"Vitality completely changed my relationship with food. I lost 15lbs in 3 months but more importantly, I have never felt more energetic."</p>
                <div className="flex items-center gap-4">
                  <img src={`https://picsum.photos/seed/user${i}/50/50`} className="rounded-full" alt="Client" />
                  <div>
                    <h4 className="font-bold">Sarah Jenkins</h4>
                    <p className="text-emerald-400 text-sm">Marketing Executive</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
