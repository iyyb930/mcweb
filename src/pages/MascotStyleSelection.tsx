import React from 'react';
import { Header } from '@/components/MascotCreationHeader';
import MascotStyleSelection from '@/components/MascotStyleSelection';

const MascotStyleSelectionPage = () => {
  // Progress: Assuming 6 steps total, currently on step 6 (final step)
  const currentStep = 6;
  const totalSteps = 6;
  const progressPercentage = currentStep / totalSteps * 100;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      <div className="flex-1 overflow-hidden">
        <MascotStyleSelection />
      </div>
    </div>
  );
};

export default MascotStyleSelectionPage;