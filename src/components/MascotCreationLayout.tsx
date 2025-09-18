import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/MascotCreationHeader';

interface MascotCreationLayoutProps {
  currentStep: number;
  totalSteps: number;
}

export const MascotCreationLayout: React.FC<MascotCreationLayoutProps> = ({ 
  currentStep, 
  totalSteps 
}) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
};