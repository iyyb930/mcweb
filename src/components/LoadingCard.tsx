import React from 'react';

export const LoadingCard: React.FC = () => {
  return (
    <div className="group cursor-pointer transition-all duration-300 w-full rounded-[14px] bg-white border border-gray-200 aspect-square overflow-hidden">
      <div className="relative w-full h-full">
        {/* Loading skeleton */}
        <div className="aspect-[1] w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="text-gray-500 text-sm font-medium">Generating...</div>
          </div>
        </div>
      </div>
    </div>
  );
};