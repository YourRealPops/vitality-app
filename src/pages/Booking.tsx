
import React, { useState } from 'react';
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';
import { TIME_SLOTS } from '../constants';

interface BookingProps {
  onComplete: () => void;
}

export const Booking: React.FC<BookingProps> = ({ onComplete }) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingDetails, setBookingDetails] = useState({ name: '', email: '', type: 'online' });

  const handleConfirm = () => {
    alert(`Confirmed! Your ${bookingDetails.type} session is scheduled for tomorrow at ${selectedSlot}. A link has been sent to ${bookingDetails.email}`);
    onComplete();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-serif font-bold mb-4">Book Your Session</h2>
        <p className="text-slate-500">Take the first step toward a healthier version of yourself. Choose a convenient time below.</p>
      </header>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Left: Configuration */}
          <div className="p-8 bg-slate-50 border-r border-slate-100">
            <h3 className="text-xl font-bold mb-6">1. Appointment Details</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Consultation Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setBookingDetails({...bookingDetails, type: 'online'})}
                    className={`py-3 rounded-xl border font-medium transition-all ${
                      bookingDetails.type === 'online' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    Virtual / Online
                  </button>
                  <button 
                    onClick={() => setBookingDetails({...bookingDetails, type: 'physical'})}
                    className={`py-3 rounded-xl border font-medium transition-all ${
                      bookingDetails.type === 'physical' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    In-Person
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" 
                  placeholder="Jane Doe"
                  value={bookingDetails.name}
                  onChange={(e) => setBookingDetails({...bookingDetails, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" 
                  placeholder="jane@example.com"
                  value={bookingDetails.email}
                  onChange={(e) => setBookingDetails({...bookingDetails, email: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Right: Time Selection */}
          <div className="p-8">
            <h3 className="text-xl font-bold mb-6">2. Select a Time</h3>
            <div className="grid grid-cols-2 gap-3 mb-10">
              {TIME_SLOTS.map(slot => (
                <button 
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-3 rounded-xl border transition-all flex items-center justify-center gap-2 ${
                    selectedSlot === slot 
                      ? 'bg-emerald-600 text-white border-emerald-600' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-500'
                  }`}
                >
                  <CalendarIcon size={16} />
                  {slot}
                </button>
              ))}
            </div>
            
            <button 
              disabled={!selectedSlot || !bookingDetails.name || !bookingDetails.email}
              onClick={handleConfirm}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-emerald-600 transition-all flex items-center justify-center gap-3"
            >
              Confirm Appointment
              <CheckCircle size={20} />
            </button>
            <p className="text-center text-xs text-slate-400 mt-4">No payment required now. Pay after your session.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
