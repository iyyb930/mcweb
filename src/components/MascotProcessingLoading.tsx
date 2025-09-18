import React from 'react';
import { Header } from '@/components/MascotCreationHeader';

export const MascotProcessingLoading: React.FC = () => {
  const progressPercentage = 100; // Processing is at 100% progress

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      
      <main className="flex-1 flex w-full flex-col items-center justify-center overflow-hidden max-md:max-w-full">
        <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Generating Mascot Description Diagram....
          </h1>
          
          {/* Loading area */}
          <div className="w-full max-w-4xl h-96 bg-gray-100 rounded-2xl flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        </div>
      </main>
    </div>
  );
};