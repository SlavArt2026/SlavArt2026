
import React, { useState } from 'react';
import { Workshop } from '../types';
import { BRAND_NAME, PHONE_NUMBER, ADDRESS, WHATSAPP_LINK, STUDIO_NAME, OWNER_NAME, OWNER_AGE, WHATSAPP_DIRECT } from '../constants';

interface LandingPageProps {
  onBook: (workshop: Workshop) => void;
  workshops: Workshop[];
  onAdmin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onBook, workshops }) => {
  const [leadData, setLeadData] = useState({ name: '', phone: '', note: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const organizations = [
    'משטרת ישראל',
    'שב״כ',
    'שב״ס',
    'עובדי העירייה',
    'כוחות הביטחון',
    'יחידות מובחרות',
    'חברות אבטחה',
    'משרד הביטחון'
  ];

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead Captured:', leadData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="animate-in fade-in duration-1000 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden py-10 md:py-20">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-40 scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1600")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/20 z-10"></div>
        
        <div className="relative z-20 text-center max-w-4xl px-4 sm:px-6">
          <div className="mb-4 inline-block px-4 py-1 bg-[#c19a6b]/20 border border-[#c19a6b]/30 rounded-full text-[#c19a6b] text-xs sm:text-sm font-bold tracking-widest animate-pulse uppercase">
            מבית סטודיו {STUDIO_NAME}
          </div>
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-black mb-4 tracking-tight leading-none uppercase text-white drop-shadow-2xl">
            מעבר לקו
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-100 mb-8 font-bold leading-relaxed max-w-2xl mx-auto px-2">
            מרחב לגברים שלא רגילים לדבר.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-5 bg-[#c19a6b] text-black font-black text-lg rounded-xl shadow-2xl shadow-[#c19a6b]/40 hover:bg-white transform hover:-translate-y-1 transition-all"
            >
              לסדנאות הקרובות
            </button>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-5 bg-green-600/30 text-green-400 border border-green-600/50 rounded-xl hover:bg-green-600 hover:text-white transition-all font-bold text-lg"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.483 8.413-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.499-5.688-1.447l-6.308 1.654zm6.222-3.661c1.589.943 3.139 1.439 4.78 1.44 5.432.002 9.85-4.417 9.853-9.85.002-2.634-1.025-5.109-2.892-6.976-1.866-1.867-4.341-2.894-6.974-2.895-5.432 0-9.85 4.418-9.853 9.851-.001 1.738.487 3.432 1.414 4.931l-1.073 3.916 4.026-1.057zm12.082-6.541c-.331-.166-1.956-.966-2.259-1.076-.303-.11-.524-.165-.744.165-.221.331-.856 1.076-1.049 1.3-.193.221-.386.248-.717.083-.331-.166-1.4-.515-2.667-1.644-1.012-.903-1.694-2.019-1.893-2.35-.199-.331-.021-.51.145-.675.15-.148.331-.386.497-.579.166-.193.221-.331.331-.552.11-.221.055-.414-.028-.579-.083-.166-.744-1.792-1.021-2.454-.269-.651-.542-.562-.744-.572-.193-.01-.414-.012-.635-.012s-.579.083-.883.414c-.303.331-1.159 1.132-1.159 2.759s1.214 3.197 1.379 3.418c.165.221 2.39 3.65 5.789 5.117.808.349 1.44.557 1.93.714.811.257 1.549.221 2.132.135.65-.097 1.956-.8 2.232-1.572.276-.773.276-1.435.193-1.573-.083-.138-.303-.221-.634-.387z"/></svg>
              מעבר לוואצאפ
            </a>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="bg-[#050505] border-y border-white/5 py-6 overflow-hidden flex">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-gray-600 font-black text-xl uppercase tracking-widest">
          {Array(10).fill(organizations).flat().map((org, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{org}</span>
              <span className="w-2 h-2 bg-[#c19a6b]/20 rounded-full"></span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @media (max-width: 640px) {
          .animate-marquee {
            animation-duration: 25s;
          }
        }
      `}</style>

      {/* Owner Story Section */}
      <section className="py-24 px-6 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-[#c19a6b]/10 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1551918120-9739cb430c6d?q=80&w=800" 
              className="relative rounded-2xl shadow-2xl w-full h-[350px] sm:h-[500px] object-cover border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
              alt={`Artist ${OWNER_NAME}`}
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[#c19a6b] font-bold tracking-widest uppercase text-sm mb-4 block underline decoration-2 underline-offset-8">הסיפור שלי</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-white leading-tight">15 שנות ניסיון, חיבור אחד עמוק</h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                שמי {OWNER_NAME}, בן {OWNER_AGE}. עליתי לישראל מבלארוס, שם ספגתי את יסודות האומנות הקלאסית והמודרנית בלימודים גבוהים. עם מעל ל-15 שנות ניסיון בעולם הציור והיצירה, גיליתי שהכוח האמיתי של אומנות הוא לא בתוצאה הסופית, אלא בחיבור שהיא יוצרת בין אנשים.
              </p>
              <p>
                ב-<strong>{BRAND_NAME}</strong> שבסטודיו <strong>{STUDIO_NAME}</strong>, אני מביא את המומחיות שלי כדי לעזור לכם להוריד את המסכות. אין צורך בניסיון קודם - רק ברצון לתת לידיים ולצבע לעשות את העבודה במקומכם.
              </p>
              <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-6">
                <div>
                  <p className="font-bold text-white mb-2 uppercase text-xs tracking-wider">סטודיו הבית:</p>
                  <p className="flex items-center gap-2 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#c19a6b]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {ADDRESS}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-white mb-2 uppercase text-xs tracking-wider">צרו קשר ישיר:</p>
                  <div className="flex items-center gap-4">
                    <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 text-sm hover:text-[#c19a6b] transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#c19a6b]" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      {PHONE_NUMBER}
                    </a>
                    <a href={WHATSAPP_DIRECT} target="_blank" rel="noopener noreferrer" className="bg-green-600/20 text-green-400 p-2 rounded-lg hover:bg-green-600 hover:text-white transition-all text-xs font-bold flex items-center gap-1">
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.483 8.413-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.499-5.688-1.447l-6.308 1.654zm6.222-3.661c1.589.943 3.139 1.439 4.78 1.44 5.432.002 9.85-4.417 9.853-9.85.002-2.634-1.025-5.109-2.892-6.976-1.866-1.867-4.341-2.894-6.974-2.895-5.432 0-9.85 4.418-9.853 9.851-.001 1.738.487 3.432 1.414 4.931l-1.073 3.916 4.026-1.057zm12.082-6.541c-.331-.166-1.956-.966-2.259-1.076-.303-.11-.524-.165-.744.165-.221.331-.856 1.076-1.049 1.3-.193.221-.386.248-.717.083-.331-.166-1.4-.515-2.667-1.644-1.012-.903-1.694-2.019-1.893-2.35-.199-.331-.021-.51.145-.675.15-.148.331-.386.497-.579.166-.193.221-.331.331-.552.11-.221.055-.414-.028-.579-.083-.166-.744-1.792-1.021-2.454-.269-.651-.542-.562-.744-.572-.193-.01-.414-.012-.635-.012s-.579.083-.883.414c-.303.331-1.159 1.132-1.159 2.759s1.214 3.197 1.379 3.418c.165.221 2.39 3.65 5.789 5.117.808.349 1.44.557 1.93.714.811.257 1.549.221 2.132.135.65-.097 1.956-.8 2.232-1.572.276-.773.276-1.435.193-1.573-.083-.138-.303-.221-.634-.387z"/></svg>
                      שלחו וואצאפ
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leave Details Form Section */}
      <section id="contact" className="py-24 px-6 bg-black">
        <div className="max-w-3xl mx-auto bg-[#0a0a0a] p-10 rounded-3xl border border-white/5 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">השאירו פרטים</h2>
            <p className="text-gray-400">נחזור אליכם בהקדם עם כל המידע על הסדנאות הקרובות</p>
          </div>
          
          {isSubmitted ? (
            <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
               <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-xl font-bold">הפרטים נשלחו בהצלחה!</p>
              <p className="text-gray-500 mt-2">{OWNER_NAME} יחזור אליך בהקדם.</p>
            </div>
          ) : (
            <form onSubmit={handleLeadSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block text-right">שם מלא</label>
                  <input 
                    required
                    type="text" 
                    value={leadData.name}
                    onChange={(e) => setLeadData({...leadData, name: e.target.value})}
                    placeholder="הכנס שם מלא"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all text-right"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block text-right">טלפון</label>
                  <input 
                    required
                    type="tel" 
                    value={leadData.phone}
                    onChange={(e) => setLeadData({...leadData, phone: e.target.value})}
                    placeholder="05X-XXXXXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all text-right"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block text-right">הערה / בקשה (אופציונלי)</label>
                <textarea 
                  rows={3}
                  value={leadData.note}
                  onChange={(e) => setLeadData({...leadData, note: e.target.value})}
                  placeholder="ספר לנו קצת עליך..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b] transition-all text-right"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-[#c19a6b] text-black font-black text-lg rounded-xl shadow-xl hover:bg-white transition-all transform hover:scale-[1.01]"
              >
                שלח פרטים
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Gift Section for Women */}
      <section className="py-24 px-6 bg-[#c19a6b]">
        <div className="max-w-4xl mx-auto text-center text-black">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight">מחפשת לפנק את הגבר שלך?</h2>
          <p className="text-lg sm:text-xl mb-10 font-medium opacity-90 leading-relaxed px-4 text-center">
            תני לו את המתנה שהוא לא ידע שהוא צריך. מרחב של שקט, יצירה וחברותא גברית. 
            מתנה מושלמת ליום הולדת, שחרור ממילואים או סתם כדי להגיד תודה.
          </p>
          <button 
             onClick={() => document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' })}
             className="w-full sm:w-auto px-12 py-5 bg-black text-white font-black text-xl rounded-2xl hover:scale-105 transition-all shadow-2xl"
          >
            רכשי שובר מתנה או סדנה
          </button>
        </div>
      </section>

      {/* Workshop List */}
      <section id="workshops" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[#c19a6b] font-bold tracking-widest uppercase text-sm mb-4 block">הזדמנויות קרובות</span>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase mb-2">Workshops</h2>
            <p className="text-gray-400">הקבוצות קטנות ואינטימיות (עד 15 איש) כדי לאפשר מרחב אמיתי לכל אחד.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-right">
          {workshops.map((w) => (
            <div key={w.id} className="group bg-[#151515] rounded-3xl overflow-hidden border border-white/5 hover:border-[#c19a6b]/30 transition-all flex flex-col h-full shadow-lg">
              <div className="relative h-64 overflow-hidden">
                <img src={w.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={w.title} />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold border border-white/10">
                  {new Date(w.date).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}
                </div>
                {w.status === 'full' && (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-[4px] flex items-center justify-center">
                    <span className="bg-[#7c2d12] text-white font-black px-8 py-3 rounded-lg rotate-[-5deg] text-lg uppercase shadow-xl">Full House</span>
                  </div>
                )}
              </div>
              <div className="p-8 sm:p-10 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-4">{w.title}</h3>
                <p className="text-gray-400 text-sm mb-8 line-clamp-3 leading-relaxed">{w.description}</p>
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5 gap-4">
                  <div className="text-2xl sm:text-3xl font-black text-white whitespace-nowrap order-2">
                    ₪{w.price}
                  </div>
                  <button 
                    disabled={w.status === 'full'}
                    onClick={() => onBook(w)}
                    className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-bold text-sm transition-all text-center order-1 ${
                      w.status === 'full' 
                        ? 'bg-white/5 text-gray-600 cursor-not-allowed border border-white/5' 
                        : 'bg-[#c19a6b] text-black hover:bg-white shadow-lg'
                    }`}
                  >
                    {w.status === 'full' ? 'רשימת המתנה' : 'להרשמה'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
