
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-12 px-4 w-full max-w-4xl text-center">
      <div className="space-y-4">
        <p className="text-sm text-slate-500 font-bold">
          ⓒ 2026. Kwon's class. All rights reserved.
        </p>
        <div className="flex flex-col items-center gap-1">
          <p className="text-[11px] text-slate-400 leading-relaxed max-w-lg">
            본 도구는 QR 코드 내의 텍스트/링크 추출 기능만 제공하며, 연결된 사이트의 콘텐츠와는 일절 무관합니다.
          </p>
          <p className="text-[11px] text-slate-300">
            Client-side only QR processing. No images are uploaded to any server.
          </p>
        </div>
      </div>
    </footer>
  );
};
