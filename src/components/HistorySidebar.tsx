import React, { useState } from 'react';
import { useEditContext } from '@/contexts/EditContext';
import islandBackground from '@/assets/island-background.png';
import coffeeExplosion from '@/assets/coffee-explosion.png';
import meetMang from '@/assets/meet-mang.png';
import mascotCollection from '@/assets/mascot-collection.png';

interface HistoryItem {
  id: string;
  thumbnail: string;
  timestamp: Date;
  imageSrc: string;
}

export const HistorySidebar: React.FC = () => {
  const [selectedHistory, setSelectedHistory] = useState<string | null>(null);
  const { setSelectedImage } = useEditContext();

  const historyItems: HistoryItem[] = [
    {
      id: '1',
      thumbnail: islandBackground,
      imageSrc: islandBackground,
      timestamp: new Date()
    },
    {
      id: '2',
      thumbnail: coffeeExplosion,
      imageSrc: coffeeExplosion,
      timestamp: new Date()
    },
    {
      id: '3',
      thumbnail: meetMang,
      imageSrc: meetMang,
      timestamp: new Date()
    },
    {
      id: '4',
      thumbnail: mascotCollection,
      imageSrc: mascotCollection,
      timestamp: new Date()
    }
  ];

  // Preload all images for faster switching
  React.useEffect(() => {
    historyItems.forEach(item => {
      const img = new Image();
      img.src = item.imageSrc;
    });
  }, []);

  const handleHistorySelect = (historyId: string) => {
    setSelectedHistory(historyId);
    const selectedItem = historyItems.find(item => item.id === historyId);
    if (selectedItem) {
      setSelectedImage(selectedItem.imageSrc);
    }
  };

  return (
    <aside className="items-stretch bg-zinc-100 flex flex-col w-[119px] pt-2 pb-[17px] px-2 rounded-[14px] h-full max-h-full overflow-y-auto">
      <div className="flex min-h-[19px] w-full flex-col items-stretch text-sm text-[rgba(125,125,122,1)] font-medium whitespace-nowrap leading-7 justify-center flex-shrink-0">
        <div className="flex h-4 w-full items-center gap-1 justify-center px-2 rounded-[14px_14px_0px_0px]">
          <div className="self-stretch flex items-center gap-1 my-auto">
            <img
              src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/70e29d3a101f4a24233c250791b9b2481e444053?placeholderIfAbsent=true"
              alt="History icon"
              className="aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto"
            />
            <h2 className="self-stretch my-auto">
              History
            </h2>
          </div>
        </div>
      </div>
      
      <div className="self-center flex flex-1 max-w-full w-[103px] flex-col items-center mt-3 overflow-y-auto">
        <div className="flex w-full flex-col items-center justify-start">
          <div className="flex w-full max-w-[103px] flex-col items-stretch justify-center">
            <div className="flex w-full items-center gap-1 justify-center flex-wrap">
              {historyItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleHistorySelect(item.id)}
                  className={`aspect-[1] object-contain w-[100px] shrink-0 my-auto rounded-md border border-gray-200 cursor-pointer transition-opacity hover:opacity-80 ${
                    selectedHistory === item.id ? 'ring-2 ring-[#006FEE]' : ''
                  }`}
                >
                  <img
                    src={item.thumbnail}
                    alt={`History item ${item.id}`}
                    className="aspect-[1] object-contain w-[100px] rounded-md"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
