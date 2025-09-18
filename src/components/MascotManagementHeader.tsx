import React from 'react';
import { useNavigate } from 'react-router-dom';
import mcIcon from '@/assets/mc.svg';

export const MascotManagementHeader: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <header className="border-zinc-200 border-b min-h-20 w-full text-lg text-black font-bold max-md:max-w-full">
      <nav className="flex min-h-20 w-full items-center justify-between px-4 max-md:max-w-full" role="navigation" aria-label="Main navigation">
        <button
          onClick={handleBack}
          className="p-0 border-none bg-transparent cursor-pointer"
          aria-label="Go back"
        >
          <img
            src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/0273ac753117f442dc5f09824a3b407a811da2aa?placeholderIfAbsent=true"
            className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
            alt="Back icon"
          />
        </button>
        <div className="flex items-center justify-center flex-1 gap-1">
          <img src={mcIcon} alt="MascotCraft" className="w-7 h-auto" />
          <div className="text-lg font-bold">MascotCraft</div>
        </div>
        <img
          src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/3e3a965fa1d7848b9f2469e82ba3ec455f286fb2?placeholderIfAbsent=true"
          className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
          alt="User profile"
        />
      </nav>
    </header>
  );
};