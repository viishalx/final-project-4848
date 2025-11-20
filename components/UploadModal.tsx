import React, { useState } from 'react';
import { X, UploadCloud, Sparkles, Loader2 } from 'lucide-react';
import { parseWhatsAppChat } from '../services/geminiService';
import { Opportunity } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataParsed: (data: Opportunity[]) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onDataParsed }) => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setIsAnalyzing(true);
    try {
      // Simulate processing time for UX if response is too fast
      const results = await parseWhatsAppChat(text);
      
      // Add artificial delay for the "Scanning" effect if dataset is small
      if (results.length < 5) {
        await new Promise(r => setTimeout(r, 1500));
      }

      onDataParsed(results);
      setText('');
      onClose();
    } catch (error) {
      alert("Failed to analyze data. Please check your API Key or try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Sample data to fill for demo purposes
  const fillSample = () => {
    setText(`
[10/10/23, 9:00 AM] Admin: Looking for a plumber in Indiranagar. Urgent. Contact 9876543210.
[10/10/23, 9:15 AM] ShopKeeper: Sales boy needed for shoe shop. Salary 12k. Basavanagudi.
[10/10/23, 9:30 AM] TechGuy: Laptop repair available at affordable prices. 8884445555.
[10/10/23, 10:00 AM] Recruiter: Hiring Data Entry operators. WFH allowed. 15k salary. Call 9998887776.
    `);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Import WhatsApp Data</h2>
            <p className="text-sm text-slate-400">Paste chat export to extract opportunities.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 overflow-hidden flex flex-col">
          <textarea
            className="w-full h-64 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500 resize-none mb-4 font-mono"
            placeholder="Paste exported chat text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
          />
          
          <div className="flex justify-between items-center">
            <button 
              onClick={fillSample}
              className="text-xs text-blue-400 hover:text-blue-300 underline"
              disabled={isAnalyzing}
            >
              Use Sample Data
            </button>

            <span className="text-xs text-slate-500">
              Powered by Gemini 2.5 Flash
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            disabled={isAnalyzing}
          >
            Cancel
          </button>
          <button 
            onClick={handleAnalyze}
            disabled={!text.trim() || isAnalyzing}
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold text-white transition-all
              ${!text.trim() || isAnalyzing 
                ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-lg shadow-blue-500/25'}
            `}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Parsing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze & Map
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;