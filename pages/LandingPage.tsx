import React from 'react';
import { Radar, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="h-screen w-full relative overflow-hidden bg-slate-950 flex flex-col items-center justify-center text-center px-4">
      
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }} 
      />
      
      {/* Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 animate-fade-in-up">
        <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-2xl mb-8">
          <Radar className="text-blue-500 w-16 h-16 animate-pulse-slow" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
          Aspass <span className="text-blue-500">Connect</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-light">
          Real-time discovery for nearby opportunities.
          <br />
          <span className="text-sm text-slate-600 mt-2 block">Visibility • Verification • Action</span>
        </p>

        <button 
          onClick={onStart}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-500 hover:scale-105 focus:outline-none ring-offset-2 ring-blue-600"
        >
          <span className="mr-2 text-lg">Explore Map</span>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
        </button>
      </div>

      <div className="absolute bottom-8 text-slate-600 text-xs uppercase tracking-widest">
        Bridging the gap for Tier 2 & 3 Towns
      </div>
    </div>
  );
};

export default LandingPage;