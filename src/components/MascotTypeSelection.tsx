import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MascotTypeCard from './MascotTypeCard';
import AnimalBasedIcon from '@/assets/Animal-Based.svg';
import HumanLikeIcon from '@/assets/Human-Like.svg';
import ObjectBasedIcon from '@/assets/Object-Based.svg';
import TechnologyThemedIcon from '@/assets/Technology-Themed.svg';
import ArtisticStyleIcon from '@/assets/Artistic-Style.svg';

interface MascotType {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const mascotTypes: MascotType[] = [
  {
    id: 'animal-based',
    title: 'Animal-Based',
    icon: <img src={AnimalBasedIcon} alt="Animal-Based" className="w-full h-full object-contain" />,
  },
  {
    id: 'human-like',
    title: 'Human-Like',
    icon: <img src={HumanLikeIcon} alt="Human-Like" className="w-full h-full object-contain" />,
  },
  {
    id: 'object-based',
    title: 'Object-Based',
    icon: <img src={ObjectBasedIcon} alt="Object-Based" className="w-full h-full object-contain" />,
  },
  {
    id: 'technology-themed',
    title: 'Technology-Themed',
    icon: <img src={TechnologyThemedIcon} alt="Technology-Themed" className="w-full h-full object-contain" />,
  },
  {
    id: 'artistic-style',
    title: 'Artistic-Style',
    icon: <img src={ArtisticStyleIcon} alt="Artistic-Style" className="w-full h-full object-contain" />,
  },
];

const MascotTypeSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string>('');

  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId);
  };

  const handleSkip = () => {
    console.log('Skipping mascot type selection');
    // Navigate to next step
    navigate('/mascot-options-selection');
  };

  const handleContinue = () => {
    console.log('Selected mascot type:', selectedType);
    // Navigate to next step
    navigate('/mascot-options-selection');
  };


  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedType) {
      handleContinue();
    } else {
      handleSkip();
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <form onSubmit={handleSubmit}>
        {/* Header Section */}
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-black mb-4">
              Pick your mascot type
            </h1>
            <p className="text-gray-500 text-lg">
              Your selection will help us create a unique mascot tailored to a theme, style, or culture.
            </p>
          </div>
          <button
            type="button"
            onClick={selectedType ? handleContinue : handleSkip}
            className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
              selectedType 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
            }`}
          >
            {selectedType ? 'Continue' : 'Skip'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Mascot Type Grid */}
        <section 
          className="grid grid-cols-3 gap-6 mb-8"
          role="group"
          aria-labelledby="mascot-type-heading"
        >
          <h2 id="mascot-type-heading" className="sr-only">
            Select mascot type
          </h2>
          {mascotTypes.map((mascotType) => (
            <MascotTypeCard
              key={mascotType.id}
              id={mascotType.id}
              title={mascotType.title}
              icon={mascotType.icon}
              isSelected={selectedType === mascotType.id}
              onSelect={handleTypeSelect}
            />
          ))}
          
          {/* Custom Input Card */}
          <div 
            className={`border-2 rounded-2xl p-6 min-h-[180px] flex flex-col cursor-text transition-all hover:shadow-md ${
              selectedType === 'custom' ? 'border-blue-500 bg-white' : 'border-gray-200 bg-gray-50'
            }`}
            onClick={(e) => {
              handleTypeSelect('custom');
              const textarea = e.currentTarget.querySelector('textarea');
              if (textarea) textarea.focus();
            }}
          >
            <div className="flex-1 flex flex-col justify-center">
              <textarea
                placeholder="Enter your custom requirements..."
                className="w-full h-20 resize-none border-none outline-none text-sm transition-colors text-gray-700 placeholder-gray-400 bg-transparent"
                maxLength={500}
                onFocus={() => handleTypeSelect('custom')}
              />
            </div>
            <div className="text-xs text-gray-400 text-right mt-4">
              500/500
            </div>
          </div>
        </section>

        <input
          type="hidden"
          name="selectedMascotType"
          value={selectedType}
        />
      </form>
    </main>
  );
};

export default MascotTypeSelection;