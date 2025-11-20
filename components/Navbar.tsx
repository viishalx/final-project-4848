import React from 'react';
import { Radar, PlusCircle } from 'lucide-react';

interface NavbarProps {
  onUploadClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onUploadClick }) => {
  return (
    <nav className="h-[70px] border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
          <Radar className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Aspass Connect</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Hyperlocal Discovery</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onUploadClick}
          className="flex items-center gap-2 bg-white text-slate-950 px-4 py-2 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors"
        >
          <PlusCircle size={18} />
          <span>Add Source</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;