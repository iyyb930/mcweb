import React from 'react';
import { Header } from '@/components/MascotCreationHeader';
import MascotTypeSelection from '@/components/MascotTypeSelection';

const MascotTypeSelectionPage = () => {
  // Progress: Assuming this is step 8 out of total steps
  const currentStep = 8;
  const totalSteps = 10;
  const progressPercentage = currentStep / totalSteps * 100;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      <div className="flex-1 overflow-auto">
        <MascotTypeSelection />
      </div>
    </div>
  );
};

export default MascotTypeSelectionPage;