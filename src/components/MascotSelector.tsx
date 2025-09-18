import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Upload, X } from 'lucide-react';
import MascotStyleCard from './MascotStyleCard';
import mascot1 from '../assets/mascot-1-panda.png';
import mascot2 from '../assets/mascot-2-koala.png';
import mascot3 from '../assets/mascot-3-green.png';
import mascot4 from '../assets/mascot-4-bear-blue.png';
import mascot5 from '../assets/mascot-5-orange.png';
import mascot6 from '../assets/mascot-6-tv.png';
import mascot7 from '../assets/mascot-7-monster.png';
import mascot8 from '../assets/mascot-8-businessman.png';
import mascot9 from '../assets/mascot-9-goat.png';
import mascot10 from '../assets/mascot-10-polar-bear.png';

interface MascotSelectorProps {
  selectedAvatar?: string;
  onAvatarSelect?: (avatar: string) => void;
}

interface MascotStyle {
  id: string;
  imageUrl: string;
  style: string;
}

const mascotStyles: MascotStyle[] = [
  {
    id: 'style-1',
    imageUrl: mascot1,
    style: 'Cute Panda Style',
  },
  {
    id: 'style-2',
    imageUrl: mascot2,
    style: 'Cute Koala Style',
  },
  {
    id: 'style-3',
    imageUrl: mascot3,
    style: 'Green Character Style',
  },
  {
    id: 'style-4',
    imageUrl: mascot4,
    style: 'Blue Bear Style',
  },
  {
    id: 'style-5',
    imageUrl: mascot5,
    style: 'Orange Character Style',
  },
  {
    id: 'style-6',
    imageUrl: mascot6,
    style: 'TV Robot Style',
  },
  {
    id: 'style-7',
    imageUrl: mascot7,
    style: 'Monster Style',
  },
  {
    id: 'style-8',
    imageUrl: mascot8,
    style: 'Businessman Style',
  },
  {
    id: 'style-9',
    imageUrl: mascot9,
    style: 'Goat Style',
  },
  {
    id: 'style-10',
    imageUrl: mascot10,
    style: 'Polar Bear Style',
  },
  {
    id: 'style-11',
    imageUrl: mascot1,
    style: 'Panda Variant',
  },
  {
    id: 'style-12',
    imageUrl: mascot2,
    style: 'Koala Variant',
  },
  {
    id: 'style-13',
    imageUrl: mascot3,
    style: 'Green Variant',
  },
  {
    id: 'style-14',
    imageUrl: mascot4,
    style: 'Blue Bear Variant',
  },
];

export const MascotSelector: React.FC<MascotSelectorProps> = ({ 
  selectedAvatar = mascot1,
  onAvatarSelect 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['style-1']); // Initialize with first style selected

  const handleAvatarClick = () => {
    setIsModalOpen(true);
  };

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyles(prev => {
      if (prev.includes(styleId)) {
        // Don't allow deselecting if it's the only selected item
        if (prev.length === 1) {
          return prev;
        }
        return prev.filter(id => id !== styleId);
      } else {
        // Don't allow selecting more than 4 styles
        if (prev.length >= 4) {
          return prev;
        }
        return [...prev, styleId];
      }
    });
  };

  const getSelectedStyleImages = () => {
    return selectedStyles.slice(0, 4).map(styleId => {
      const style = mascotStyles.find(s => s.id === styleId);
      return style?.imageUrl || selectedAvatar;
    });
  };

  const renderAvatarContent = () => {
    const selectedImages = getSelectedStyleImages();
    
    if (selectedImages.length === 0) {
      return (
        <img
          src={selectedAvatar}
          alt="Selected avatar"
          className="aspect-[1] object-contain w-full h-full rounded-xl"
        />
      );
    }
    
    if (selectedImages.length === 1) {
      return (
        <img
          src={selectedImages[0]}
          alt="Selected avatar"
          className="aspect-[1] object-contain w-full h-full rounded-xl"
        />
      );
    }
    
    if (selectedImages.length === 2) {
      return (
        <div className="w-full h-full flex gap-0.5">
          <img
            src={selectedImages[0]}
            alt="Selected avatar 1"
            className="aspect-[1] object-contain w-1/2 h-full rounded-l-xl"
          />
          <img
            src={selectedImages[1]}
            alt="Selected avatar 2"
            className="aspect-[1] object-contain w-1/2 h-full rounded-r-xl"
          />
        </div>
      );
    }
    
    // 3 or 4 images - 2x2 grid
    return (
      <div className="w-full h-full grid grid-cols-2 gap-0.5">
        {selectedImages.map((imageUrl, index) => (
          <img
            key={index}
            src={imageUrl}
            alt={`Selected avatar ${index + 1}`}
            className={`aspect-[1] object-contain w-full h-full ${
              index === 0 ? 'rounded-tl-xl' :
              index === 1 ? 'rounded-tr-xl' :
              index === 2 ? 'rounded-bl-xl' : 'rounded-br-xl'
            }`}
          />
        ))}
      </div>
    );
  };

  const handleFileUpload = () => {
    console.log('Upload file for avatar');
  };

  return (
    <>
      <div className="self-stretch w-[57px] my-auto">
        <div className="items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex min-h-8 w-[57px] h-[57px] bg-zinc-100 p-1 rounded-xl">
          <div className="flex w-full items-center gap-[9px] h-full flex-1 shrink basis-[0%] pr-px">
            <button 
              className="self-stretch min-h-12 w-12 my-auto rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-hidden"
              onClick={handleAvatarClick}
              type="button"
              aria-label="Select avatar"
            >
              {renderAvatarContent()}
            </button>
          </div>
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden p-0">
          <DialogHeader className="px-6 py-4 border-b flex flex-row items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-black">
              Select Style
            </DialogTitle>
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Confirm
            </button>
          </DialogHeader>
          
          <div className="px-6 py-4 flex-1 overflow-y-auto" style={{scrollbarWidth: 'thin'}}>
            <div className="grid grid-cols-5 gap-4">
              {mascotStyles.slice(0, 14).map((style) => (
                <MascotStyleCard
                  key={style.id}
                  id={style.id}
                  imageUrl={style.imageUrl}
                  style={style.style}
                  isSelected={selectedStyles.includes(style.id)}
                  onSelect={handleStyleSelect}
                  disabled={!selectedStyles.includes(style.id) && selectedStyles.length >= 4}
                />
              ))}
              
              {/* Upload Avatar Card */}
              <div
                className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-gray-400 hover:bg-gray-50 aspect-square min-h-[120px]"
                onClick={handleFileUpload}
                role="button"
                tabIndex={0}
                aria-label="Upload custom avatar"
              >
                <Upload className="w-6 h-6 text-gray-400 mb-2" />
                <div className="text-center">
                  <p className="text-xs font-medium text-gray-700 mb-1">Choose a avatar</p>
                  <p className="text-xs text-gray-500">file or drop it here</p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
