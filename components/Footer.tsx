
import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'terms' | 'privacy' | null>(null);

  const Modal = ({ title, content, onClose }: { title: string; content: React.ReactNode; onClose: () => void }) => (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-left">
      <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[70vh] overflow-y-auto shadow-2xl">
        <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
        <div className="text-sm text-slate-600 space-y-4 leading-relaxed whitespace-pre-wrap">
          {content}
        </div>
        <button 
          onClick={onClose}
          className="mt-6 w-full py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
        >
          닫기
        </button>
      </div>
    </div>
  );

  return (
    <footer className="mt-auto py-12 px-4 w-full max-w-4xl text-center">
      <div className="flex justify-center gap-4 mb-6 text-xs font-bold text-slate-400">
        <button onClick={() => setModalType('terms')} className="hover:text-blue-500 transition-colors underline">이용약관</button>
        <button onClick={() => setModalType('privacy')} className="hover:text-blue-500 transition-colors underline">개인정보처리방침</button>
      </div>

      <div className="space-y-4">
        <p className="text-sm text-slate-500 font-bold">
          ⓒ 2026. Kwon's class. All rights reserved.
        </p>
        <div className="flex flex-col items-center gap-1">
          <p className="text-[11px] text-slate-400 leading-relaxed max-w-lg">
            본 도구는 QR 코드 내의 텍스트/링크 추출 기능만 제공하며, 연결된 사이트의 콘텐츠 및 안전성과는 일절 무관합니다. 모든 이용 책임은 사용자에게 있습니다.
          </p>
        </div>
      </div>

      {modalType === 'terms' && (
        <Modal 
          title="이용약관" 
          onClose={() => setModalType(null)}
          content={
            <>
              <p>1. 본 서비스는 QR 코드를 해석하여 텍스트로 보여주는 무료 도구입니다.</p>
              <p>2. 서비스 이용 과정에서 발생하는 링크 이동 및 콘텐츠 실행에 따른 모든 책임은 사용자에게 있으며, 본 서비스(QWER)는 어떠한 법적 책임도 지지 않습니다.</p>
              <p>3. 부적절하거나 유해한 웹사이트로 연결되는 QR 코드를 스캔하지 않도록 주의하시기 바랍니다.</p>
            </>
          }
        />
      )}

      {modalType === 'privacy' && (
        <Modal 
          title="개인정보처리방침" 
          onClose={() => setModalType(null)}
          content={
            <>
              <p>1. QWER은 사용자의 이미지를 서버로 전송하거나 저장하지 않습니다.</p>
              <p>2. 스캔된 텍스트 데이터는 사용자의 편의를 위해 브라우저의 로컬 저장소(LocalStorage)에만 저장되며, 서비스 제공자는 이에 접근할 수 없습니다.</p>
              <p>3. 공용 PC 이용 시 타인이 자신의 기록을 보지 못하도록 '전체 삭제' 기능을 통해 데이터를 삭제할 것을 권장합니다.</p>
            </>
          }
        />
      )}
    </footer>
  );
};
