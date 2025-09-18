import React from 'react';
import { Header } from '@/components/MascotCreationHeader';
import MascotOptionsSelection from '@/components/MascotOptionsSelection';

const MascotOptionsSelectionPage = () => {
  // Progress: Assuming this is step 9 out of total steps
  const currentStep = 9;
  const totalSteps = 10;
  const progressPercentage = currentStep / totalSteps * 100;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      <div className="flex-1 overflow-auto">
        <MascotOptionsSelection />
      </div>
    </div>
  );
};

export default MascotOptionsSelectionPage;