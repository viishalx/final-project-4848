import React from 'react';
import { Opportunity, OpportunityType } from '../types';
import { MapPin, Phone, Shield, Clock, Briefcase, Wrench } from 'lucide-react';

interface OpportunityCardProps {
  data: Opportunity;
  isSelected: boolean;
  onClick: () => void;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ data, isSelected, onClick }) => {
  // Trust Score Color Logic
  const getScoreColor = (score: number) => {
    if (score >= 4) return 'text-green-400';
    if (score === 3) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div 
      onClick={onClick}
      className={`
        relative p-4 rounded-lg border cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'bg-slate-800 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] transform scale-[1.02]' 
          : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
        }
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <div className={`
          p-1.5 rounded-md 
          ${data.type === OpportunityType.JOB ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}
        `}>
          {data.type === OpportunityType.JOB ? <Briefcase size={16} /> : <Wrench size={16} />}
        </div>
        <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded text-xs font-medium">
          <Shield size={12} className={getScoreColor(data.trustScore)} />
          <span className={getScoreColor(data.trustScore)}>{data.trustScore} / 5</span>
        </div>
      </div>

      <h3 className="font-bold text-slate-100 mb-1 text-sm md:text-base line-clamp-1">{data.title}</h3>
      <p className="text-slate-400 text-xs mb-3 line-clamp-2 h-8">{data.description}</p>

      <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
        <div className="flex items-center gap-1.5">
          <MapPin size={12} className="text-slate-500" />
          <span className="truncate">{data.location.address}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Phone size={12} className="text-slate-500" />
          <span>{data.contactPhone}</span>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-slate-800 flex justify-between items-center">
        <span className="text-[10px] text-slate-500 flex items-center gap-1">
          <Clock size={10} />
          Just now
        </span>
        <span className="text-[10px] text-slate-600 uppercase tracking-wider">
          {data.sourceGroup}
        </span>
      </div>
    </div>
  );
};

export default OpportunityCard;