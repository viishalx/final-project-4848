import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import LandingPage from './pages/LandingPage';
import UploadModal from './components/UploadModal';
import { Opportunity, OpportunityType } from './types';

// Initial Mock Data to populate the map before upload
const INITIAL_DATA: Opportunity[] = [
  {
    id: '1',
    title: 'Electrician Needed Urgent',
    description: 'Looking for experienced electrician for shop wiring. MG Road area.',
    type: OpportunityType.JOB,
    trustScore: 4,
    contactPhone: '9845012345',
    postedAt: new Date().toISOString(),
    location: { lat: 12.9750, lng: 77.5980, address: 'MG Road' },
    sourceGroup: 'Bangalore Jobs'
  },
  {
    id: '2',
    title: 'Tiffin Service',
    description: 'Home made hygienic food available. Lunch and Dinner.',
    type: OpportunityType.SERVICE,
    trustScore: 5,
    contactPhone: '8765432109',
    postedAt: new Date().toISOString(),
    location: { lat: 12.9680, lng: 77.5920, address: 'Residency Rd' },
    sourceGroup: 'Local Services'
  },
  {
    id: '3',
    title: 'Delivery Boy - Swiggy',
    description: 'Join immediately. Weekly payout. Bike required.',
    type: OpportunityType.JOB,
    trustScore: 3,
    contactPhone: 'Hidden',
    postedAt: new Date().toISOString(),
    location: { lat: 12.9800, lng: 77.6000, address: 'Shivajinagar' },
    sourceGroup: 'Delivery Jobs'
  }
];

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(INITIAL_DATA);

  const handleNewData = (newData: Opportunity[]) => {
    // Append new data to existing (or replace, depending on preference. Append is better for "Aggregation")
    setOpportunities(prev => [...newData, ...prev]);
  };

  if (!hasStarted) {
    return <LandingPage onStart={() => setHasStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <Navbar onUploadClick={() => setIsUploadModalOpen(true)} />
      
      <main className="container mx-auto pt-4">
        <Dashboard data={opportunities} />
      </main>

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)}
        onDataParsed={handleNewData}
      />
    </div>
  );
};

export default App;