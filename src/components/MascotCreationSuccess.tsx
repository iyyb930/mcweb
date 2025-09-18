import React from 'react';
import { Header } from '@/components/MascotCreationHeader';

interface MascotCreationSuccessProps {
  mascotImage: string;
  mascotTitle?: string;
  onBuyIt?: () => void;
  onCreateAssets?: () => void;
}

export const MascotCreationSuccess: React.FC<MascotCreationSuccessProps> = ({
  mascotImage,
  mascotTitle = "Your Mascot",
  onBuyIt,
  onCreateAssets
}) => {
  const progressPercentage = 100; // Completed

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      
      <main className="flex-1 flex w-full flex-col items-center justify-center overflow-hidden max-md:max-w-full">
        <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center mt-[75px]">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 text-center">
            Well done! You've Created a Mascot
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 text-center">
            What would you like to do next?
          </p>
          
          {/* Action buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={onBuyIt}
              className="bg-[#006FEE] text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 transition-colors"
            >
              Buy It
            </button>
            <button
              onClick={onCreateAssets}
              className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              Create Assets
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </button>
          </div>
          
          {/* Mascot showcase */}
          <div className="w-full max-w-6xl aspect-[9/6] bg-gray-100 rounded-2xl overflow-hidden shadow-lg flex items-center scale-[0.8]">
            {/* Left side - Text content */}
            <div className="flex-1 px-12 py-8">
              <h2 className="text-7xl font-bold text-gray-900 mb-8 leading-tight">
                {mascotTitle}
              </h2>
              <p className="text-base text-gray-600 leading-relaxed max-w-lg font-normal">
                Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...
              </p>
            </div>
            
            {/* Right side - Mascot image */}
            <div className="flex-1 flex items-center justify-center px-12">
              <img
                src={mascotImage}
                alt={mascotTitle}
                className="w-80 h-80 object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};