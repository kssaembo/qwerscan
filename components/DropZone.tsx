
import React from 'react';

interface DropZoneProps {
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  isProcessing: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFileSelect, fileInputRef, isProcessing }) => {
  const handleClick = () => fileInputRef.current?.click();

  return (
    <div 
      onClick={handleClick}
      className={`
        relative group cursor-pointer
        border-4 border-dashed rounded-3xl p-12 transition-all duration-300
        flex flex-col items-center justify-center text-center
        ${isProcessing ? 'border-blue-300 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30'}
      `}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileSelect} 
        className="hidden" 
        accept="image/*"
      />
      
      <div className="bg-blue-100 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform">
        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-slate-800 mb-2">
        {isProcessing ? '이미지 분석 중...' : '이미지를 붙여넣거나(Ctrl+V) 클릭하여 업로드하세요'}
      </h2>
      
      <p className="text-slate-500 max-w-md leading-relaxed">
        프린트 스크린 버튼으로 화면 캡처를 하거나 윈도우 단축키(<span className="font-semibold text-blue-600">Win + Shift + S</span>)로 캡처한 뒤 바로 붙여넣으면 편리합니다! <br/>
        <span className="text-sm mt-2 block opacity-70">한번에 하나의 QR코드를 업로드 해주세요.</span>
      </p>

      {isProcessing && (
        <div className="absolute inset-0 bg-white/60 rounded-3xl flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};
