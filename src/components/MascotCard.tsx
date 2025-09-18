import React, { useState } from 'react';
import { Pencil } from 'lucide-react';

interface MascotCardProps {
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  onClick?: () => void;
  isFavorited?: boolean;
  onFavoriteToggle?: () => void;
  onPick?: () => void;
}

export const MascotCard: React.FC<MascotCardProps> = ({
  image,
  title = 'WALL.E',
  subtitle = 'Title name',
  description = 'A mascot character will be generated based on these settings.A mascot',
  onClick,
  isFavorited = false,
  onFavoriteToggle,
  onPick
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    setHasError(true);
  };
  return (
    <div className="group cursor-pointer transition-all duration-300 w-full rounded-[14px] bg-white border border-gray-200 aspect-square overflow-hidden hover:shadow-lg">
      <div className="relative w-full h-full">
        {/* Loading skeleton */}
        {isLoading && (
          <div className="aspect-[1] w-full h-full bg-gray-100 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        )}
        
        {/* Error state */}
        {hasError && (
          <div className="aspect-[1] w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-gray-400 text-center">
              <div className="w-8 h-8 mx-auto mb-2 opacity-50">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21,15 16,10 5,21"/>
                </svg>
              </div>
              <span className="text-xs">加载失败</span>
            </div>
          </div>
        )}
        
        <img
          src={image}
          alt={title || 'Mascot'}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0 absolute inset-0' : 'opacity-100'
          } ${hasError ? 'hidden' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
        
        {/* Action buttons overlay - only show on hover */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          <button 
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
              isFavorited 
                ? 'bg-red-50 hover:bg-red-100 text-red-500' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
            aria-label={isFavorited ? "取消收藏" : "收藏"}
            onClick={(e) => {
              e.stopPropagation();
              onFavoriteToggle?.();
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorited ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <button 
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Edit mascot"
          >
            <Pencil size={20} />
          </button>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onPick?.();
            }}
            className="bg-[#006FEE] text-white px-6 py-2 rounded-full font-medium hover:bg-blue-600 transition-colors"
            aria-label="Pick this mascot"
          >
            Pick
          </button>
        </div>
      </div>
    </div>
  );
};