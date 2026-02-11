
import React, { useState, useEffect } from 'react';
import { View, Workshop, Participant } from './types';
import { MOCK_WORKSHOPS } from './constants';
import LandingPage from './components/LandingPage';
import BookingFlow from './components/BookingFlow';
import AdminDashboard from './components/AdminDashboard';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LANDING);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [workshops, setWorkshops] = useState<Workshop[]>(MOCK_WORKSHOPS);
  const [participants, setParticipants] = useState<Participant[]>([]);

  const handleBookNow = (workshop: Workshop) => {
    setSelectedWorkshop(workshop);
    setView(View.BOOKING);
  };

  const handleBookingComplete = (participant: Participant) => {
    setParticipants([...participants, participant]);
    
    // Update workshop capacity
    setWorkshops(prev => prev.map(w => 
      w.id === participant.workshopId 
        ? { ...w, currentParticipants: w.currentParticipants + 1 }
        : w
    ));
    
    setView(View.SUCCESS);
  };

  const renderView = () => {
    switch (view) {
      case View.LANDING:
        return <LandingPage onBook={handleBookNow} workshops={workshops} onAdmin={() => setView(View.ADMIN)} />;
      case View.BOOKING:
        return selectedWorkshop ? (
          <BookingFlow 
            workshop={selectedWorkshop} 
            onCancel={() => setView(View.LANDING)}
            onComplete={handleBookingComplete}
          />
        ) : <LandingPage onBook={handleBookNow} workshops={workshops} onAdmin={() => setView(View.ADMIN)} />;
      case View.ADMIN:
        return <AdminDashboard workshops={workshops} participants={participants} onBack={() => setView(View.LANDING)} />;
      case View.SUCCESS:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in duration-700">
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-4">נתראה בסדנה</h1>
            <p className="text-xl text-gray-400 mb-8 max-w-md">הרישום שלך נקלט בהצלחה. שלחנו לך מייל עם כל הפרטים וקישור לתשלום.</p>
            <button 
              onClick={() => setView(View.LANDING)}
              className="px-8 py-3 bg-[#c19a6b] text-black font-bold rounded-lg hover:bg-[#a07e56] transition-all"
            >
              חזרה לדף הבית
            </button>
          </div>
        );
      default:
        return <LandingPage onBook={handleBookNow} workshops={workshops} onAdmin={() => setView(View.ADMIN)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <Header setView={setView} currentView={view} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
