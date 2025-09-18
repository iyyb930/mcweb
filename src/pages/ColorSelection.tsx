import React from 'react';
import { Header } from '@/components/MascotCreationHeader';
import ColorSelection from '@/components/ColorSelection';

const ColorSelectionPage = () => {
  // Progress: Assuming 7 steps total, currently on step 7 (final step)
  const currentStep = 7;
  const totalSteps = 7;
  const progressPercentage = currentStep / totalSteps * 100;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      <div className="flex-1 overflow-hidden">
        <ColorSelection />
      </div>
    </div>
  );
};

export default ColorSelectionPage;