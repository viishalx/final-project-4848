import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { Opportunity, OpportunityType } from '../types';
import { Phone, ShieldCheck } from 'lucide-react';

interface MapComponentProps {
  opportunities: Opportunity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

// Component to fly to location when selected
const MapUpdater = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 14, { animate: true });
  }, [center, map]);
  return null;
};

const MapComponent: React.FC<MapComponentProps> = ({ opportunities, selectedId, onSelect }) => {
  const [center, setCenter] = useState<[number, number]>([12.9716, 77.5946]);

  useEffect(() => {
    if (selectedId) {
      const opp = opportunities.find(o => o.id === selectedId);
      if (opp) {
        setCenter([opp.location.lat, opp.location.lng]);
      }
    } else if (opportunities.length > 0) {
       // Default center on the first few items average or just the first one
       setCenter([opportunities[0].location.lat, opportunities[0].location.lng]);
    }
  }, [selectedId, opportunities]);

  const getMarkerColor = (type: OpportunityType) => {
    return type === OpportunityType.JOB ? '#3b82f6' : '#10b981'; // Blue for Job, Emerald for Service
  };

  return (
    <div className="h-full w-full rounded-xl overflow-hidden border border-slate-800 shadow-2xl z-0">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%', background: '#0f172a' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapUpdater center={center} />

        {opportunities.map((opp) => (
          <CircleMarker
            key={opp.id}
            center={[opp.location.lat, opp.location.lng]}
            pathOptions={{ 
              color: getMarkerColor(opp.type),
              fillColor: getMarkerColor(opp.type),
              fillOpacity: selectedId === opp.id ? 0.9 : 0.5,
              weight: selectedId === opp.id ? 3 : 1,
            }}
            radius={selectedId === opp.id ? 10 : 6}
            eventHandlers={{
              click: () => onSelect(opp.id),
            }}
          >
            <Popup className="bg-slate-900 text-slate-100 border-none">
              <div className="min-w-[200px] p-1">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    opp.type === OpportunityType.JOB ? 'bg-blue-900 text-blue-200' : 'bg-emerald-900 text-emerald-200'
                  }`}>
                    {opp.type}
                  </span>
                  <div className="flex items-center text-yellow-400 text-xs font-bold gap-1">
                    <ShieldCheck size={12} />
                    {opp.trustScore}/5
                  </div>
                </div>
                <h3 className="font-bold text-slate-100 text-sm mb-1">{opp.title}</h3>
                <p className="text-slate-400 text-xs mb-3 line-clamp-2">{opp.description}</p>
                <div className="flex items-center text-slate-300 text-xs gap-2">
                  <Phone size={12} /> {opp.contactPhone}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;