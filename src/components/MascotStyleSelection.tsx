import React, { useState } from 'react';
import { ChevronRight, Upload, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MascotStyleCard from './MascotStyleCard';

interface MascotStyle {
  id: string;
  imageUrl: string;
  style: string;
}

const mascotStyles: MascotStyle[] = [
  {
    id: 'style-1',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/67f9959cf5cffbc556cbe90b407edbd3c19944eb?placeholderIfAbsent=true',
    style: 'Cute Dog Style 1',
  },
  {
    id: 'style-2',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a18959fe27f8ca09751b72e11162e9a1ff833afe?placeholderIfAbsent=true',
    style: 'Cute Dog Style 2',
  },
  {
    id: 'style-3',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/e38a0bf2a237ae47a65d32990a9456672f543c92?placeholderIfAbsent=true',
    style: 'Cute Dog Style 3',
  },
  {
    id: 'style-4',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/aa0173df02ffc03b6173a166b95a139ed4af452e?placeholderIfAbsent=true',
    style: 'Cute Dog Style 4',
  },
  {
    id: 'style-5',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/0aad99713118c47b2b1e9ecf8f1ae72f99fb1966?placeholderIfAbsent=true',
    style: 'Cute Dog Style 5',
  },
  {
    id: 'style-6',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a5cfdc12b3286afb9ce156b1ab7b0844efcd2554?placeholderIfAbsent=true',
    style: 'Cute Dog Style 6',
  },
  {
    id: 'style-7',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/84a6d04f41c0fb128856bb4a0b6890096ccbc65b?placeholderIfAbsent=true',
    style: 'Cute Dog Style 7',
  },
  {
    id: 'style-8',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/5146f588e6bfc2b92ba6905b5b035ce3a5cb9ad1?placeholderIfAbsent=true',
    style: 'Cute Dog Style 8',
  },
  {
    id: 'style-9',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/67f9959cf5cffbc556cbe90b407edbd3c19944eb?placeholderIfAbsent=true',
    style: 'Cute Dog Style 9',
  },
  {
    id: 'style-10',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a18959fe27f8ca09751b72e11162e9a1ff833afe?placeholderIfAbsent=true',
    style: 'Cute Dog Style 10',
  },
  {
    id: 'style-11',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/e38a0bf2a237ae47a65d32990a9456672f543c92?placeholderIfAbsent=true',
    style: 'Cute Dog Style 11',
  },
  {
    id: 'style-12',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/aa0173df02ffc03b6173a166b95a139ed4af452e?placeholderIfAbsent=true',
    style: 'Cute Dog Style 12',
  },
  {
    id: 'style-13',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/0aad99713118c47b2b1e9ecf8f1ae72f99fb1966?placeholderIfAbsent=true',
    style: 'Cute Dog Style 13',
  },
  {
    id: 'style-14',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a5cfdc12b3286afb9ce156b1ab7b0844efcd2554?placeholderIfAbsent=true',
    style: 'Cute Dog Style 14',
  },
];

const MascotStyleSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [noFavorites, setNoFavorites] = useState(false);

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyles(prev => {
      if (prev.includes(styleId)) {
        return prev.filter(id => id !== styleId);
      } else {
        return [...prev, styleId];
      }
    });
    setNoFavorites(false);
  };

  const handleNoFavorites = () => {
    setNoFavorites(!noFavorites);
    if (!noFavorites) {
      setSelectedStyles([]);
    }
  };

  const handleSkip = () => {
    console.log('Skipping mascot style selection');
    // Skip goes to next step
    navigate('/color-selection');
  };

  const handleContinue = () => {
    console.log('Selected mascot styles:', selectedStyles);
    console.log('No favorites selected:', noFavorites);
    // Navigate to color selection page
    navigate('/color-selection');
  };

  const handleFileUpload = () => {
    console.log('Upload file for avatar');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedStyles.length > 0 || noFavorites) {
      handleContinue();
    } else {
      handleSkip();
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto px-6 overflow-hidden">
      <form onSubmit={handleSubmit} className="h-full flex flex-col overflow-hidden">
        {/* Header Section - Fixed */}
        <div className="py-12 flex items-start justify-between flex-shrink-0">
          <div>
            <h1 className="text-4xl font-bold text-black mb-4">
              Pick your favorite mascots
            </h1>
            <p className="text-gray-600 text-lg">
              Choose your favorite mascots to personalize your experience.
            </p>
          </div>
          <button
            type="button"
            onClick={selectedStyles.length > 0 || noFavorites ? handleContinue : handleSkip}
            className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
              selectedStyles.length > 0 || noFavorites
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
            }`}
          >
            {selectedStyles.length > 0 || noFavorites ? 'Continue' : 'Skip'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        
        {/* Scrollable Mascot Grid */}
        <div className="flex-1 overflow-y-scroll pb-8" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
          <style dangerouslySetInnerHTML={{__html: `
            .flex-1::-webkit-scrollbar { 
              display: none;
            }
          `}} />
          <section 
            className="grid grid-cols-5 gap-6"
            role="group"
            aria-labelledby="mascot-style-heading"
          >
            <h2 id="mascot-style-heading" className="sr-only">
              Select favorite mascot styles
            </h2>
            {mascotStyles.slice(0, 14).map((style) => (
              <MascotStyleCard
                key={style.id}
                id={style.id}
                imageUrl={style.imageUrl}
                style={style.style}
                isSelected={selectedStyles.includes(style.id)}
                onSelect={handleStyleSelect}
                disabled={noFavorites}
              />
            ))}
            
            {/* Upload Avatar Card */}
            <div
              className={`bg-white border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-gray-400 hover:bg-gray-50 aspect-square min-h-[150px] ${
                noFavorites ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={!noFavorites ? handleFileUpload : undefined}
              role="button"
              tabIndex={noFavorites ? -1 : 0}
              aria-label="Upload custom avatar"
            >
              <Upload className="w-8 h-8 text-gray-400 mb-3" />
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700 mb-1">Choose a avatar</p>
                <p className="text-xs text-gray-500">File or drop it here</p>
              </div>
            </div>
          </section>
        </div>

        <input
          type="hidden"
          name="selectedMascotStyles"
          value={selectedStyles.join(',')}
        />
        <input
          type="hidden"
          name="noFavorites"
          value={noFavorites.toString()}
        />
      </form>
    </div>
  );
};

export default MascotStyleSelection;