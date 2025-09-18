import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ColorCard from './ColorCard';

interface Color {
  id: string;
  name: string;
  gradient: string;
  bgColor: string;
}

const colors: Color[] = [
  {
    id: 'blue',
    name: 'Blue',
    gradient: 'bg-gradient-to-br from-blue-400 to-blue-700',
    bgColor: 'bg-blue-500',
  },
  {
    id: 'purple',
    name: 'Purple',
    gradient: 'bg-gradient-to-br from-purple-400 to-purple-700',
    bgColor: 'bg-purple-500',
  },
  {
    id: 'pink',
    name: 'Pink',
    gradient: 'bg-gradient-to-br from-pink-400 to-pink-600',
    bgColor: 'bg-pink-500',
  },
  {
    id: 'red',
    name: 'Red',
    gradient: 'bg-gradient-to-br from-red-400 to-red-600',
    bgColor: 'bg-red-500',
  },
  {
    id: 'orange',
    name: 'Orange',
    gradient: 'bg-gradient-to-br from-orange-400 to-orange-600',
    bgColor: 'bg-orange-500',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    gradient: 'bg-gradient-to-br from-yellow-400 to-yellow-500',
    bgColor: 'bg-yellow-500',
  },
  {
    id: 'green',
    name: 'Green',
    gradient: 'bg-gradient-to-br from-green-400 to-green-600',
    bgColor: 'bg-green-500',
  },
  {
    id: 'teal',
    name: 'Teal',
    gradient: 'bg-gradient-to-br from-teal-400 to-teal-600',
    bgColor: 'bg-teal-500',
  },
  {
    id: 'gray',
    name: 'Gray',
    gradient: 'bg-gradient-to-br from-gray-400 to-gray-600',
    bgColor: 'bg-gray-500',
  },
];

const ColorSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const handleColorSelect = (colorId: string) => {
    setSelectedColors(prev => {
      if (prev.includes(colorId)) {
        return prev.filter(id => id !== colorId);
      } else {
        return [...prev, colorId];
      }
    });
  };

  const handleSkip = () => {
    console.log('Skipping color selection');
    // Navigate to next step
    navigate('/mascot-type-selection');
  };

  const handleContinue = () => {
    console.log('Selected colors:', selectedColors);
    // Navigate to next step  
    navigate('/mascot-type-selection');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedColors.length > 0) {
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
              Pick colors for your mascot
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl">
              Please provide the colors you would like your mascot to use. You can choose your brand colors or your favorite colors.
            </p>
          </div>
          <button
            type="button"
            onClick={selectedColors.length > 0 ? handleContinue : handleSkip}
            className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
              selectedColors.length > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
            }`}
          >
            {selectedColors.length > 0 ? 'Continue' : 'Skip'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Color Grid */}
        <div className="flex-1">
          <section 
            className="grid grid-cols-3 gap-4 w-full p-2.5"
            role="group"
            aria-labelledby="color-selection-heading"
          >
            <h2 id="color-selection-heading" className="sr-only">
              Select colors for your mascot
            </h2>
            {colors.map((color) => (
              <ColorCard
                key={color.id}
                id={color.id}
                name={color.name}
                gradient={color.gradient}
                bgColor={color.bgColor}
                isSelected={selectedColors.includes(color.id)}
                onSelect={handleColorSelect}
              />
            ))}
          </section>
        </div>

        <input
          type="hidden"
          name="selectedColors"
          value={selectedColors.join(',')}
        />
      </form>
    </div>
  );
};

export default ColorSelection;