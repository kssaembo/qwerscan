
import React from 'react';
import { ScannedQR } from '../types';

interface ResultListProps {
  results: ScannedQR[];
  onNavigate: (url: string) => void;
}

export const ResultList: React.FC<ResultListProps> = ({ results, onNavigate }) => {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('클립보드에 복사되었습니다.');
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <h3 className="text-lg font-bold text-slate-800 px-1">인식 결과</h3>
      {results.map((qr) => (
        <div 
          key={qr.id} 
          className="bg-white border-2 border-blue-400 rounded-2xl p-6 shadow-[0_0_20px_rgba(59,130,246,0.3)] flex flex-col md:flex-row justify-between items-center gap-4 transition-all animate-pulse-border"
        >
          <div className="flex-1 w-full overflow-hidden">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></span>
              Decoded Content
            </p>
            <p className="text-slate-800 font-semibold break-all whitespace-pre-wrap text-lg">{qr.text}</p>
          </div>
          
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={() => handleCopy(qr.text)}
              className="px-5 py-3 text-sm font-bold bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors min-w-[100px]"
            >
              복사하기
            </button>
            {qr.text.startsWith('http') && (
              <button 
                onClick={() => onNavigate(qr.text)}
                className="px-5 py-3 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 min-w-[100px]"
              >
                이동하기
              </button>
            )}
          </div>
        </div>
      ))}
      <style>{`
        @keyframes pulse-border {
          0% { border-color: rgba(59,130,246,0.4); box-shadow: 0 0 10px rgba(59,130,246,0.2); }
          50% { border-color: rgba(59,130,246,1); box-shadow: 0 0 25px rgba(59,130,246,0.5); }
          100% { border-color: rgba(59,130,246,0.4); box-shadow: 0 0 10px rgba(59,130,246,0.2); }
        }
        .animate-pulse-border {
          animation: pulse-border 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};
