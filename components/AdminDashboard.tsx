
import React, { useState } from 'react';
import { Workshop, Participant } from '../types';
import { generateWorkshopIdea } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminDashboardProps {
  workshops: Workshop[];
  participants: Participant[];
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ workshops, participants, onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'workshops' | 'participants' | 'ai-planner'>('overview');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{title: string, description: string, promptForPainting: string} | null>(null);
  const [targetAudience, setTargetAudience] = useState('לוחמים משוחררים');

  const statsData = workshops.map(w => ({
    name: w.title.substring(0, 15) + '...',
    occupancy: Math.round((w.currentParticipants / w.maxParticipants) * 100),
    count: w.currentParticipants
  }));

  const handleGenerateIdea = async () => {
    setAiLoading(true);
    const result = await generateWorkshopIdea(targetAudience);
    setAiResult(result);
    setAiLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold">לוח בקרה</h1>
          <p className="text-gray-400">ניהול הסדנאות והמשתתפים שלך</p>
        </div>
        <div className="flex gap-4">
          <button 
             onClick={onBack}
             className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm"
          >
            חזרה לאתר
          </button>
          <button className="px-6 py-2 bg-[#c19a6b] text-black font-bold rounded-xl hover:bg-[#d4b18c] transition-all text-sm">
            סדנה חדשה +
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-8 border-b border-white/5 overflow-x-auto pb-2 custom-scrollbar">
        {[
          { id: 'overview', label: 'סקירה כללית' },
          { id: 'workshops', label: 'ניהול סדנאות' },
          { id: 'participants', label: 'רשימת נרשמים' },
          { id: 'ai-planner', label: 'מתכנן AI' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab.id ? 'border-[#c19a6b] text-[#c19a6b]' : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="bg-[#151515] p-8 rounded-3xl border border-white/5 flex flex-col justify-between">
            <span className="text-gray-500 text-sm font-semibold">סה"כ הכנסות (צפי)</span>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-black">₪{workshops.reduce((acc, curr) => acc + (curr.currentParticipants * curr.price), 0)}</span>
              <span className="text-green-500 text-xs font-bold">+12% מהחודש שעבר</span>
            </div>
          </div>
          <div className="bg-[#151515] p-8 rounded-3xl border border-white/5 flex flex-col justify-between">
            <span className="text-gray-500 text-sm font-semibold">נרשמים פעילים</span>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-black">{workshops.reduce((acc, curr) => acc + curr.currentParticipants, 0)}</span>
              <span className="text-gray-500 text-xs">מתוך {workshops.reduce((acc, curr) => acc + curr.maxParticipants, 0)} מקומות</span>
            </div>
          </div>
          <div className="bg-[#151515] p-8 rounded-3xl border border-white/5 flex flex-col justify-between">
            <span className="text-gray-500 text-sm font-semibold">סדנאות קרובות</span>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-black">{workshops.filter(w => w.status === 'upcoming').length}</span>
              <span className="text-amber-500 text-xs font-bold">2 מלאות לחלוטין</span>
            </div>
          </div>

          <div className="md:col-span-3 bg-[#151515] p-8 rounded-3xl border border-white/5 mt-8 h-[400px]">
            <h3 className="font-bold mb-8">תפוסת סדנאות (%)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} />
                <YAxis stroke="#555" fontSize={12} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151515', border: '1px solid #333' }}
                  itemStyle={{ color: '#c19a6b' }}
                />
                <Bar dataKey="occupancy" radius={[8, 8, 0, 0]}>
                  {statsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.occupancy > 80 ? '#c19a6b' : '#333'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'workshops' && (
        <div className="space-y-4 animate-in fade-in duration-500">
           {workshops.map(w => (
             <div key={w.id} className="bg-[#151515] p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <img src={w.image} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold">{w.title}</h4>
                    <p className="text-xs text-gray-500">{new Date(w.date).toLocaleDateString('he-IL')} | {w.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                   <div className="text-center">
                     <div className="text-sm font-bold">{w.currentParticipants}/{w.maxParticipants}</div>
                     <div className="text-[10px] uppercase tracking-wider text-gray-600">משתתפים</div>
                   </div>
                   <div className="text-center">
                     <div className="text-sm font-bold">₪{w.currentParticipants * w.price}</div>
                     <div className="text-[10px] uppercase tracking-wider text-gray-600">הכנסות</div>
                   </div>
                   <button className="text-gray-400 hover:text-white p-2">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                       <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                     </svg>
                   </button>
                </div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'participants' && (
        <div className="bg-[#151515] rounded-3xl border border-white/5 overflow-hidden animate-in fade-in duration-500">
           <div className="overflow-x-auto">
             <table className="w-full text-right">
                <thead className="bg-white/5 text-gray-500 text-xs uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">שם מלא</th>
                    <th className="px-6 py-4">סדנה</th>
                    <th className="px-6 py-4">סטטוס</th>
                    <th className="px-6 py-4">תאריך רישום</th>
                    <th className="px-6 py-4">פעולות</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {participants.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500">אין נרשמים חדשים להצגה</td>
                    </tr>
                  ) : (
                    participants.map(p => (
                      <tr key={p.id} className="text-sm hover:bg-white/2">
                        <td className="px-6 py-4 font-medium">{p.fullName}</td>
                        <td className="px-6 py-4 text-gray-400">{workshops.find(w => w.id === p.workshopId)?.title}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                             p.status === 'paid' ? 'bg-green-500/20 text-green-500' : 'bg-amber-500/20 text-amber-500'
                           }`}>
                             {p.status === 'paid' ? 'שולם' : 'ממתין לתשלום'}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500">{new Date(p.registrationDate).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <button className="text-blue-400 hover:underline">שלח תזכורת</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
             </table>
           </div>
        </div>
      )}

      {activeTab === 'ai-planner' && (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
          <div className="bg-gradient-to-br from-[#c19a6b]/20 to-transparent p-8 rounded-3xl border border-[#c19a6b]/30">
            <h3 className="text-2xl font-bold mb-4">תכנון סדנה מבוסס AI</h3>
            <p className="text-gray-400 mb-8 text-sm">השתמש ב-Gemini כדי ליצור נושא לסדנה הבאה שלך, כולל הנחיות לציור שמתאימות לקהל היעד.</p>
            
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block">קהל יעד</label>
              <select 
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#c19a6b]"
              >
                <option value="לוחמים משוחררים">לוחמים משוחררים</option>
                <option value="אבות טריים">אבות טריים</option>
                <option value="שוטרים ואנשי ביטחון">שוטרים ואנשי ביטחון</option>
                <option value="גברים בתקופת גירושין">גברים בתקופת גירושין</option>
              </select>
              
              <button 
                onClick={handleGenerateIdea}
                disabled={aiLoading}
                className="w-full py-4 bg-[#c19a6b] text-black font-black rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {aiLoading ? 'מעבד רעיון...' : 'צור קונספט לסדנה'}
              </button>
            </div>
          </div>

          {aiResult && (
            <div className="bg-[#151515] p-8 rounded-3xl border border-white/5 animate-in slide-in-from-bottom-4 duration-500">
              <h4 className="text-xl font-bold text-[#c19a6b] mb-4">{aiResult.title}</h4>
              <p className="text-gray-300 mb-6 leading-relaxed">{aiResult.description}</p>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 block">הנחיה לציור (Painting Prompt)</span>
                <p className="italic text-gray-400 italic">"{aiResult.promptForPainting}"</p>
              </div>
              <button className="mt-8 w-full py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold">
                השתמש ברעיון זה לסדנה חדשה
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
