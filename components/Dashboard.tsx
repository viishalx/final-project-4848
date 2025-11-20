import React, { useState, useMemo } from 'react';
import { Opportunity, OpportunityType } from '../types';
import MapComponent from './MapComponent';
import OpportunityCard from './OpportunityCard';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Filter, Search } from 'lucide-react';

interface DashboardProps {
  data: Opportunity[];
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'ALL' | OpportunityType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesType = filterType === 'ALL' || item.type === filterType;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [data, filterType, searchQuery]);

  // Stats for the chart
  const chartData = useMemo(() => {
    const jobs = data.filter(d => d.type === OpportunityType.JOB).length;
    const services = data.filter(d => d.type === OpportunityType.SERVICE).length;
    return [
      { name: 'Jobs', count: jobs, color: '#3b82f6' },
      { name: 'Services', count: services, color: '#10b981' }
    ];
  }, [data]);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] gap-4 p-4 max-w-[1600px] mx-auto">
      
      {/* Left Sidebar: List & Filters */}
      <div className="w-full lg:w-[400px] flex flex-col gap-4 h-full">
        
        {/* Search & Filter Controls */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shrink-0">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search opportunities..." 
              className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            {(['ALL', 'JOB', 'SERVICE'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type as any)}
                className={`
                  flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all
                  ${filterType === type 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}
                `}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Widget (Mini) */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shrink-0 h-[120px]">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Visibility Radar</h3>
            <span className="text-xs text-slate-500">{data.length} Items</span>
          </div>
          <div className="h-16 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <XAxis type="number" hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '6px', fontSize: '12px' }} 
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar dataKey="count" barSize={12} radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-3 pb-4 min-h-0">
          {filteredData.length === 0 ? (
            <div className="text-center text-slate-500 mt-10">
              <p>No opportunities found.</p>
            </div>
          ) : (
            filteredData.map(opp => (
              <OpportunityCard 
                key={opp.id} 
                data={opp} 
                isSelected={selectedId === opp.id}
                onClick={() => setSelectedId(opp.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* Right Area: Map */}
      <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 relative h-full min-h-[400px]">
        <div className="absolute top-4 right-4 z-[500] bg-slate-900/80 backdrop-blur p-2 rounded-md border border-slate-700 text-xs text-slate-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Jobs
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Services
          </div>
        </div>
        <MapComponent 
          opportunities={filteredData} 
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

    </div>
  );
};

export default Dashboard;