
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BrowserQRCodeReader } from '@zxing/library';
import { SecurityBadge } from './components/SecurityBadge';
import { DropZone } from './components/DropZone';
import { ResultList } from './components/ResultList';
import { HistorySection } from './components/HistorySection';
import { Footer } from './components/Footer';
import { ScannedQR, HistoryItem } from './types';

const HISTORY_KEY = 'qwer_scan_history';
const MAX_HISTORY = 10;

const App: React.FC = () => {
  const [scannedResults, setScannedResults] = useState<ScannedQR[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const readerRef = useRef(new BrowserQRCodeReader());

  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setHistory(Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY) : []);
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const processImage = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 지원합니다.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setScannedResults([]);

    try {
      // 1초 지연 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 1000));

      const url = URL.createObjectURL(file);
      const img = new Image();
      img.src = url;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('이미지를 불러올 수 없습니다.'));
      });

      // ZXing Multi QR 인식 시도
      // decodeFromImageElement는 기본적으로 하나를 찾지만, 
      // 만약 여러 개가 있어 인식이 꼬이는 경우를 대비해 try-catch를 강화합니다.
      let result;
      try {
        // 단일 인식 시도
        result = await readerRef.current.decodeFromImageElement(img);
      } catch (decodeErr) {
        // 인식 실패 시 null 처리 (에러로 인식 중단 방지)
        console.warn('Scan failed or no QR found', decodeErr);
        result = null;
      }
      
      if (result) {
        const newScan: ScannedQR = {
          id: Math.random().toString(36).substr(2, 9),
          text: result.getText(),
          timestamp: Date.now(),
        };

        setScannedResults([newScan]);
        setHistory(prev => [newScan, ...prev].slice(0, MAX_HISTORY));
        
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } else {
        setError('QR 코드를 찾을 수 없습니다. 이미지가 선명한지 확인해 주세요.');
      }

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError('이미지 분석 중 오류가 발생했습니다.');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) processImage(file);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [processImage]);

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImage(file);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearAllHistory = () => {
    setPendingUrl('clear_all');
  };

  const handleNavigate = (url: string) => {
    setPendingUrl(url);
  };

  const confirmAction = () => {
    if (pendingUrl === 'clear_all') {
      setHistory([]);
    } else if (pendingUrl) {
      window.open(pendingUrl, '_blank', 'noopener,noreferrer');
    }
    setPendingUrl(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-12 relative">
      <SecurityBadge />
      
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-blue-600 text-white px-6 py-3 rounded-full shadow-2xl animate-bounce flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-bold">QR코드 인식이 완료되었습니다.</span>
        </div>
      )}

      {pendingUrl && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl scale-in">
            <h3 className="text-xl font-bold text-slate-900 mb-2">확인이 필요합니다</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              {pendingUrl === 'clear_all' 
                ? '모든 스캔 기록을 삭제하시겠습니까?' 
                : '외부 사이트로 연결됩니다. 주소가 안전한지 확인 후 이동하시겠습니까?'}
              {pendingUrl !== 'clear_all' && <span className="block mt-2 text-xs text-blue-500 break-all">{pendingUrl}</span>}
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setPendingUrl(null)}
                className="flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
              >
                취소
              </button>
              <button 
                onClick={confirmAction}
                className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="w-full max-w-4xl px-4 mt-8 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-blue-600 tracking-tight">QWER</h1>
          <p className="text-slate-500 font-medium italic">초간편 PC용 우리의 QR 코드 스캐너</p>
        </header>

        <DropZone 
          onFileSelect={onFileSelect} 
          fileInputRef={fileInputRef} 
          isProcessing={isProcessing} 
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-center text-sm font-medium">
            {error}
          </div>
        )}

        {scannedResults.length > 0 && (
          <ResultList 
            results={scannedResults} 
            onNavigate={handleNavigate} 
          />
        )}

        <HistorySection 
          history={history} 
          onNavigate={handleNavigate} 
          onDelete={deleteHistoryItem}
          onClearAll={clearAllHistory}
        />
      </main>

      <Footer />

      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .scale-in { animation: scale-in 0.2s ease-out; }
      `}</style>
    </div>
  );
};

export default App;
