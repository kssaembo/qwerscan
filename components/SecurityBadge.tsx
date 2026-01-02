
import React from 'react';

export const SecurityBadge: React.FC = () => {
  return (
    <div className="w-full bg-green-50 border-b border-green-100 py-2.5 px-4 flex justify-center items-center gap-2">
      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
      </svg>
      <span className="text-sm font-medium text-green-800 text-center">
        본 서비스는 이미지를 서버로 전송하지 않으며, 모든 처리는 사용자의 브라우저 내에서 안전하게 수행됩니다.
      </span>
    </div>
  );
};
