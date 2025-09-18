import React, { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MascotVariationCard from './MascotVariationCard';

interface MascotOption {
  id: string;
  name: string;
  description: string;
  personality: string;
}

const mascotOptions: MascotOption[] = [
  {
    id: 'labubu-1',
    name: 'Labubu',
    description: 'Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...',
    personality: 'Curious, energetic, eager to explore new knowledge, and positive.',
  },
  {
    id: 'labubu-2',
    name: 'Labubu',
    description: 'Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...',
    personality: 'Curious, energetic, eager to explore new knowledge, and positive.',
  },
  {
    id: 'labubu-3',
    name: 'Labubu',
    description: 'Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...',
    personality: 'Curious, energetic, eager to explore new knowledge, and positive.',
  },
  {
    id: 'labubu-4',
    name: 'Labubu',
    description: 'Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...',
    personality: 'Curious, energetic, eager to explore new knowledge, and positive.',
  },
];

const MascotOptionsSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [noFavorites, setNoFavorites] = useState<boolean>(false);

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
    setNoFavorites(false);
  };

  const handleNoFavorites = () => {
    setNoFavorites(!noFavorites);
    if (!noFavorites) {
      setSelectedOption('');
    }
  };

  const handleSkip = () => {
    console.log('Skipping mascot options selection');
    navigate('/generation-results');
  };

  const handleContinue = () => {
    console.log('Selected mascot option:', selectedOption, 'No favorites:', noFavorites);
    navigate('/generation-results');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedOption || noFavorites) {
      handleContinue();
    } else {
      handleSkip();
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="flex-shrink-0 px-6 pt-12 pb-0 -mb-6">
        <form onSubmit={handleSubmit}>
          {/* Header Section */}
            <div className="mb-12 flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold text-black mb-4">
                  Pick your mascot type
                </h1>
                <p className="text-gray-500 text-lg mb-4">
                  Your selection will help us create a unique mascot tailored to a theme, style, or culture.
                </p>
                
                {/* No Favorites Button */}
                <button 
                  type="button"
                  onClick={handleNoFavorites}
                  className={`flex items-center gap-3 px-3 py-1.5 rounded-lg border transition-colors ${
                    noFavorites 
                      ? 'border-blue-600 bg-blue-50 text-blue-600' 
                      : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="text-sm">No favorites?</span>
                </button>
              </div>
              <button
                type="button"
                onClick={selectedOption || noFavorites ? handleContinue : handleSkip}
                className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
                  selectedOption || noFavorites 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                }`}
              >
                {selectedOption || noFavorites ? 'Continue' : 'Skip'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
        </form>
      </div>
      
      {/* Scrollable Mascot Options Grid */}
      <div className="flex-1 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="px-6 pb-12">
          <section 
            className="grid grid-cols-2 gap-6"
            role="group"
            aria-labelledby="mascot-options-heading"
          >
            <h2 id="mascot-options-heading" className="sr-only">
              Select mascot option
            </h2>
            {mascotOptions.map((option) => (
              <MascotVariationCard
                key={option.id}
                id={option.id}
                name={option.name}
                description={option.description}
                personality={option.personality}
                isSelected={selectedOption === option.id}
                onSelect={handleOptionSelect}
              />
            ))}
          </section>

          <form onSubmit={handleSubmit}>
            <input
              type="hidden"
              name="selectedMascotOption"
              value={selectedOption}
            />
            <input
              type="hidden"
              name="noFavorites"
              value={noFavorites.toString()}
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default MascotOptionsSelection;