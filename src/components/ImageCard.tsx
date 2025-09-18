import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreHorizontal, Download, Edit3, Trash2, Maximize2, Scissors } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ImagePreview } from './ImagePreview';
import { useEditContext } from '@/contexts/EditContext';

interface ImageCardProps {
  src?: string;
  alt?: string;
  isLoading?: boolean;
  queuePosition?: string;
  variantCount?: number;
  onClick?: () => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  src,
  alt,
  isLoading = false,
  queuePosition,
  variantCount,
  onClick
}) => {
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  const { setSelectedImage } = useEditContext();

  const handleImageClick = () => {
    if (src) {
      setShowPreview(true);
    } else if (onClick) {
      onClick();
    }
  };
  if (isLoading) {
    return (
      <div className="relative justify-center items-center flex flex-col text-sm text-zinc-400 font-normal text-center leading-5 grow shrink w-[165px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden min-h-[326px]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        <div className="flex flex-col items-center space-y-3 z-10">
          <div className="relative">
            <div className="w-8 h-8 border-3 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-8 h-8 border-3 border-transparent border-b-blue-300 rounded-full animate-spin animation-delay-150"></div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">排队生成中</div>
            <div className="text-xs text-gray-400 font-mono">
              {queuePosition || '0/0'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!src) {
    return (
      <div className="relative justify-center items-center flex min-h-[326px] flex-col grow shrink w-[165px] rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite] transform-gpu"></div>
        <div className="flex flex-col items-center justify-center space-y-2 z-10">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          <span className="text-sm text-gray-500 animate-pulse">生成中...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative shadow-[0_0_15px_0_rgba(0,0,0,0.03),0_2px_30px_0_rgba(0,0,0,0.08),0_0_1px_0_rgba(0,0,0,0.30)] overflow-hidden text-xs text-white font-normal whitespace-nowrap leading-none grow shrink w-[165px] bg-transparent rounded-xl hover:shadow-lg transition-shadow">
      <button
        onClick={handleImageClick}
        className="w-full h-full focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl block"
      >
        <div className="flex flex-col relative aspect-[0.632] w-full">
          <img
            src={src}
            alt={alt || 'Generated image'}
            className="w-full h-full object-cover rounded-xl"
          />
          {variantCount && (
            <div className="absolute top-2 right-2 bg-[rgba(0,0,0,0.6)] flex items-center justify-center px-2 py-1 rounded-full text-xs z-10">
              <span>+{variantCount}</span>
            </div>
          )}
        </div>
      </button>
      
      {/* Action buttons that appear on hover */}
      <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm"
                className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-full"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-1" align="start">
              <div className="flex flex-col">
                <Button 
                  variant="ghost" 
                  className="justify-start text-sm h-auto py-2 px-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('Delete clicked');
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
                <Button 
                  variant="ghost" 
                  className="justify-start text-sm h-auto py-2 px-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('Upscale clicked');
                  }}
                >
                  <Maximize2 className="h-4 w-4 mr-2" />
                  Upscale
                </Button>
                <Button 
                  variant="ghost" 
                  className="justify-start text-sm h-auto py-2 px-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('Remove Background clicked');
                  }}
                >
                  <Scissors className="h-4 w-4 mr-2" />
                  Remove Background
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              console.log('Download clicked');
            }}
          >
            <Download className="h-4 w-4" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              if (src) {
                setSelectedImage(src);
              }
              navigate('/edit');
            }}
          >
            <Edit3 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Image Preview Modal */}
      {src && (
        <ImagePreview
          isOpen={showPreview}
          onClose={() => setShowPreview(false)}
          src={src}
          alt={alt}
          variantCount={variantCount}
        />
      )}
    </div>
  );
};
