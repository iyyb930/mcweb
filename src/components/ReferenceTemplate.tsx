import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface Template {
  id: string;
  src: string;
  aspectRatio: string;
  alt: string;
}

interface ReferenceTemplateProps {
  selectedTemplate?: string;
  onTemplateSelect?: (template: string) => void;
}

export const ReferenceTemplate: React.FC<ReferenceTemplateProps> = ({
  selectedTemplate,
  onTemplateSelect
}) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (templateId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(templateId)) {
        newFavorites.delete(templateId);
      } else {
        newFavorites.add(templateId);
      }
      return newFavorites;
    });
  };

  const templates: Template[] = [
    {
      id: 'template1',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/37a3df36c6b07aff91b158b593e5762708367e66?placeholderIfAbsent=true',
      aspectRatio: 'aspect-[0.63]',
      alt: 'Portrait template'
    },
    {
      id: 'template2', 
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/211622cb9b9e656d0d69be859df0f5c3f8c2b86c?placeholderIfAbsent=true',
      aspectRatio: 'aspect-[1.2]',
      alt: 'Landscape template'
    },
    {
      id: 'template3',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bd80615e552afdb17e65407babca9750bdd66fe2?placeholderIfAbsent=true', 
      aspectRatio: 'aspect-[0.8]',
      alt: 'Square template'
    },
    {
      id: 'template4',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bc14e17b97623ddf23a4e428eaafc66048dbd8fc?placeholderIfAbsent=true',
      aspectRatio: 'aspect-[0.5]',
      alt: 'Tall template'
    }
  ];

  return (
    <>
      <section className="flex w-full flex-col items-stretch text-xs text-zinc-500 font-normal leading-none mt-3">
        <header className="w-full">
          <div className="flex h-4 w-full flex-col items-stretch justify-center">
            <div className="flex min-h-6 w-full items-center pr-2">
              <h3 className="self-stretch my-auto">
                Reference Template
              </h3>
            </div>
          </div>
        </header>
        
        <div className="mt-2 columns-2 gap-0.5 space-y-0.5">
          {templates.map((template) => (
            <div
              key={template.id}
              className="relative group block w-full transition-all rounded-lg overflow-hidden break-inside-avoid mb-0.5"
            >
              <button
                className={`block w-full transition-all rounded-lg overflow-hidden border-4 ${
                  selectedTemplate === template.id 
                    ? 'border-blue-500 shadow-lg' 
                    : 'border-transparent hover:border-gray-300'
                }`}
                onClick={() => {
                  console.log('Template clicked:', template.id, 'Current selected:', selectedTemplate);
                  onTemplateSelect?.(template.id);
                }}
                aria-label={`Select ${template.alt}`}
              >
                <img
                  src={template.src}
                  alt={template.alt}
                  className={`${template.aspectRatio} object-cover w-full`}
                />
              </button>
              
              {/* Heart icon in top-right */}
              <div className="absolute top-2 right-2 z-20">
                <Heart 
                  className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer opacity-0 group-hover:opacity-100 ${
                    favorites.has(template.id) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(template.id);
                  }}
                />
              </div>
              
              {/* Hover area for magnifying glass - only the icon area */}
              <div
                className="absolute bottom-2 right-2 w-6 h-6 z-10"
                onMouseEnter={() => setPreviewImage(template.src)}
                onMouseLeave={() => setPreviewImage(null)}
              >
                <button
                  className="opacity-0 group-hover:opacity-100 w-6 h-6 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-all pointer-events-none"
                  aria-label="Preview image"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-page image preview */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center pointer-events-none">
          <img
            src={previewImage}
            alt="Template preview"
            className="max-w-[90vw] max-h-[90vh] object-contain pointer-events-none"
          />
        </div>
      )}
    </>
  );
};
