import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface TemplateCardProps {
  imageSrc: string;
  templateName?: string;
  isPlaceholder?: boolean;
  className?: string;
  aspectRatio?: string;
  templateId?: number;
  isFavorited?: boolean;
  onFavoriteToggle?: (templateId: number) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  imageSrc,
  templateName = 'Template name',
  isPlaceholder = false,
  className = '',
  aspectRatio = 'aspect-[0.631]',
  templateId = 0,
  isFavorited = false,
  onFavoriteToggle
}) => {
  if (isPlaceholder) {
    return (
      <div className={`flex min-w-60 bg-[rgba(46,50,56,0.05)] rounded-lg ${className}`} />
    );
  }

  return (
    <article className={`flex flex-col overflow-hidden relative ${aspectRatio} min-w-60 items-stretch text-xs text-white leading-none w-[268px] pt-[7px] ${className}`}>
      <img
        src={imageSrc}
        className="absolute h-full w-full object-cover inset-0"
        alt={templateName}
      />
      <div className="absolute top-2 right-2 z-10">
        <Heart 
          className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
            isFavorited ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle?.(templateId);
          }}
        />
      </div>
      <footer className="relative justify-between items-center backdrop-blur-[10px] bg-[rgba(255,255,255,0.16)] flex min-h-14 w-full gap-[40px_59px] mt-[338px] p-3 rounded-[0_0_8px_8px] border-t-[rgba(17,17,17,0.15)] border-t border-solid max-md:mt-10">
        <div className="font-medium self-stretch my-auto">
          {templateName}
        </div>
        <button className="bg-[rgba(0,0,0,0.3)] self-stretch flex min-h-8 items-center gap-2 font-normal justify-center my-auto px-3 rounded-full hover:bg-[rgba(0,0,0,0.4)] transition-colors">
          <div className="self-stretch flex items-center gap-2 justify-center my-auto">
            <div className="self-stretch flex items-center gap-2 justify-center my-auto">
              <div className="self-stretch my-auto">
                Make Same
              </div>
            </div>
          </div>
        </button>
      </footer>
    </article>
  );
};

export default TemplateCard;
