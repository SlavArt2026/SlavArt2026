
import React, { useState } from 'react';
import { Workshop, Participant } from '../types';

interface BookingFlowProps {
  workshop: Workshop;
  onCancel: () => void;
  onComplete: (participant: Participant) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ workshop, onCancel, onComplete }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    background: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newParticipant: Participant = {
      id: Math.random().toString(36).substr(2, 9),
      workshopId: workshop.id,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      background: formData.background,
      status: 'pending',
      registrationDate: new Date().toISOString()
    };
    onComplete(newParticipant);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in slide-in-from-bottom duration-500">
      <button 
        onClick={onCancel}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        חזרה
      </button>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-2">הרשמה ל{workshop.title}</h2>
          <p className="text-gray-400 mb-8">אנא מלא את הפרטים שלך כדי להבטיח את המקום בסדנה.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 block">שם מלא</label>
              <input 
                required
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all"
                placeholder="ישראל ישראלי"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 block">אימייל</label>
                <input 
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 block">טלפון</label>
                <input 
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all"
                  placeholder="050-0000000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 block">רקע (אופציונלי)</label>
              <textarea 
                value={formData.background}
                onChange={(e) => setFormData({...formData, background: e.target.value})}
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all"
                placeholder="לוחם במילואים / אבא לשניים / מחפש קצת שקט..."
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-[#c19a6b] text-black font-black text-lg rounded-xl shadow-xl shadow-[#c19a6b]/20 hover:scale-[1.02] transition-all"
            >
              המשך לתשלום והרשמה (₪{workshop.price})
            </button>
          </form>
        </div>

        <div className="space-y-8">
          <div className="bg-[#151515] p-6 rounded-3xl border border-white/5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#c19a6b]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              פרטי הסדנה
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">תאריך:</span>
                <span className="text-white font-medium">{new Date(workshop.date).toLocaleDateString('he-IL')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">שעה:</span>
                <span className="text-white font-medium">{new Date(workshop.date).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">מיקום:</span>
                <span className="text-white font-medium">{workshop.location}</span>
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-baseline">
                <span className="font-bold">סה"כ לתשלום:</span>
                <span className="text-2xl font-black text-[#c19a6b]">₪{workshop.price}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-500/10 p-6 rounded-3xl border border-blue-500/20">
            <h4 className="font-bold text-blue-400 mb-2">שימו לב</h4>
            <p className="text-xs text-blue-300 leading-relaxed">
              לאחר ההרשמה תקבלו אימייל הכולל קישור להורדת המפגש ליומן גוגל שלכם.
              ביטול אפשרי עד 48 שעות לפני המועד.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
