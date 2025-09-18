import React from 'react';
import { Header } from '@/components/MascotCreationHeader';
import UserTypeSelection from '@/components/UserTypeSelection';
const UserTypeSelectionPage = () => {
  // Progress: Assuming 4 steps total, currently on step 5 (after industry selection)
  const currentStep = 5;
  const totalSteps = 6;
  const progressPercentage = currentStep / totalSteps * 100;
   return (
     <div className="h-screen bg-white flex flex-col overflow-hidden">
       <Header progress={progressPercentage} />
       <div className="flex-1 overflow-auto">
         <UserTypeSelection />
       </div>
     </div>
   );
};
export default UserTypeSelectionPage;