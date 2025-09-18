import React from 'react';

interface ActionButtonsProps {
  onCopy?: () => void;
  onReuseSettings?: () => void;
  onRegenerate?: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onCopy,
  onReuseSettings,
  onRegenerate
}) => {
  return (
    <div className="shadow-[0_0_5px_0_rgba(0,0,0,0.05),0_2px_10px_0_rgba(0,0,0,0.20),0_0_1px_0_rgba(255,255,255,0.15)_inset] opacity-0 group-hover:opacity-100 absolute z-10 flex gap-px w-24 rounded-full right-0 top-8 bg-white/90 backdrop-blur-sm transition-opacity">
      <button
        onClick={onCopy}
        className="flex min-w-8 items-center overflow-hidden justify-center h-full w-8 p-[7px] rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="复制提示词"
        title="复制提示词"
      >
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      </button>
      <button
        onClick={onReuseSettings}
        className="flex min-w-8 items-center overflow-hidden justify-center h-full w-8 p-[7px] rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="复用设置"
        title="复用设置"
      >
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
        </svg>
      </button>
      <button
        onClick={onRegenerate}
        className="flex min-w-8 items-center overflow-hidden justify-center h-full w-8 p-[7px] rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="重新生成"
        title="重新生成"
      >
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  );
};
