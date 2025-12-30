import React from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Tag, 
  Share2, 
  Ticket,
  ChevronLeft
} from 'lucide-react';
import { NeonBackground } from './components/NeonBackground';
import { HolographicPoster } from './components/HolographicPoster';
import { NeonButton } from './components/NeonButton';
import { MOCK_EVENT } from './constants';

const App: React.FC = () => {
  const event = MOCK_EVENT;

  return (
    <div className="relative min-h-screen w-full text-white selection:bg-neon-orange selection:text-black">
      {/* 3D Background */}
      <NeonBackground />

      {/* Main Content Scrollable Layer */}
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        
        {/* Header / Nav Stub */}
        <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-4">
          <button className="flex items-center gap-2 text-gray-400 hover:text-neon-yellow transition-colors">
            <ChevronLeft size={20} />
            <span className="font-mono text-sm tracking-widest">BACK TO EVENTS</span>
          </button>
          <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-orange to-neon-yellow">
            BRAHMA<span className="text-white">2026</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Poster (3D) */}
          <div className="lg:col-span-5 lg:sticky lg:top-8">
            <HolographicPoster imageUrl={event.posterUrl} />
            
            {/* Quick Actions Mobile/Desktop */}
            <div className="mt-8 flex gap-4">
              <NeonButton className="w-full flex-1" variant="primary">
                <Ticket size={18} />
                Register - {event.currency}{event.amount}
              </NeonButton>
              <NeonButton className="w-auto" variant="secondary">
                <Share2 size={18} />
              </NeonButton>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Title Section */}
            <div className="border-l-4 border-neon-orange pl-6 py-2 bg-gradient-to-r from-neon-orange/10 to-transparent">
              <div className="flex items-center gap-3 text-neon-yellow font-mono text-sm mb-2">
                <Tag size={14} />
                <span className="uppercase tracking-widest">{event.category}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wide leading-none mb-4 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                {event.title}
              </h1>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 p-6 rounded-lg hover:border-neon-red/50 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-800 rounded group-hover:bg-neon-red group-hover:text-black transition-colors">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 className="text-gray-400 text-sm font-mono uppercase">Date</h3>
                    <p className="text-xl font-bold">{event.date}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 p-6 rounded-lg hover:border-neon-red/50 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-800 rounded group-hover:bg-neon-red group-hover:text-black transition-colors">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-gray-400 text-sm font-mono uppercase">Time</h3>
                    <p className="text-xl font-bold">{event.time}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 p-6 rounded-lg hover:border-neon-red/50 transition-colors group md:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-800 rounded group-hover:bg-neon-red group-hover:text-black transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-gray-400 text-sm font-mono uppercase">Venue</h3>
                    <p className="text-xl font-bold">{event.venue}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Description */}
            <div className="bg-gray-900/30 backdrop-blur-md border border-gray-800 p-8 rounded-lg relative overflow-hidden">
               {/* Decorative corner */}
               <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-neon-orange/20 to-transparent pointer-events-none"></div>
               
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-neon-yellow block"></span>
                EVENT BRIEF
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg font-light">
                {event.description}
              </p>
            </div>

            {/* Coordinator */}
            <div className="bg-black/40 border border-dashed border-gray-700 p-6 rounded-lg">
              <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">Event Coordinator</h3>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-neon-red to-neon-orange p-[2px]">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                      <User size={20} className="text-gray-300" />
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{event.coordinator.name}</p>
                    <p className="text-neon-orange text-sm font-mono">Lead Organizer</p>
                  </div>
                </div>
                
                <a 
                  href={`tel:${event.coordinator.phone}`}
                  className="flex items-center gap-3 px-4 py-2 bg-gray-800 hover:bg-neon-yellow hover:text-black transition-all rounded text-sm font-mono"
                >
                  <Phone size={16} />
                  {event.coordinator.phone}
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>
      
      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-red via-neon-orange to-neon-yellow z-50"></div>
    </div>
  );
};

export default App;