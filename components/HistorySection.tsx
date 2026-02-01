
import React, { useState } from 'react';
import { HistoryItem } from '../types';

interface HistorySectionProps {
  history: HistoryItem[];
  onNavigate: (url: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ history, onNavigate, onDelete, onClearAll }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (history.length === 0) return null;

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(ts);
  };

  return (
    <div className="pt-8 border-t border-slate-100">
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-6 flex items-start gap-3">
        <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-xs text-amber-700 leading-relaxed">
          <span className="font-bold">보안 안내:</span> 학교, PC방 등 공용 PC에서 사용 중이신가요? <br/>
          자신의 정보 보호를 위해 사용 후에는 반드시 <span className="underline font-bold">전체 삭제</span> 버튼을 눌러주세요.
        </p>
      </div>

      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-2 relative">
          <h3 className="text-lg font-bold text-slate-800">최근 기록</h3>
          <div 
            className="cursor-help text-slate-400 hover:text-blue-500"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          {showTooltip && (
            <div className="absolute left-0 bottom-full mb-2 w-64 bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl z-10 leading-relaxed">
              이 기록은 오직 현재 사용 중인 이 브라우저에만 <span className="text-blue-300 font-bold underline">최대 10개까지</span> 저장되며, 타인은 절대 볼 수 없습니다.
              <div className="absolute left-4 -bottom-1 w-2 h-2 bg-slate-800 rotate-45"></div>
            </div>
          )}
        </div>
        <button 
          onClick={onClearAll}
          className="text-sm text-slate-400 hover:text-red-500 transition-colors font-medium"
        >
          전체 삭제
        </button>
      </div>

      <div className="space-y-3">
        {history.map((item) => (
          <div 
            key={item.id} 
            className="group flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-xl hover:border-blue-200 transition-all"
          >
            <div className="hidden sm:flex shrink-0 w-10 h-10 items-center justify-center bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-1.17-12.29a2.956 2.956 0 012.873-2.715m2.873 2.715a2.956 2.956 0 01-2.873 2.715m0 0a2.956 2.956 0 01-2.873-2.715m0 0c0-1.213.383-2.336 1.034-3.257m0 0A9.99 9.99 0 0112 2.147m0 0A9.99 9.99 0 0114.719 5.242M10.747 10.747L4.343 4.343m0 0L10.747 10.747m0 0l-6.404 6.404m6.404-6.404l6.404 6.404m-6.404-6.404l6.404-6.404m-6.404-6.404l6.404-6.404" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{formatDate(item.timestamp)}</span>
              </div>
              <p className="text-sm text-slate-700 truncate font-medium">{item.text}</p>
            </div>

            <div className="flex gap-1">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(item.text);
                  alert('복사되었습니다.');
                }}
                className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                title="복사"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                </svg>
              </button>
              {item.text.startsWith('http') && (
                <button 
                  onClick={() => onNavigate(item.text)}
                  className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                  title="이동"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              )}
              <button 
                onClick={() => onDelete(item.id)}
                className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                title="삭제"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
