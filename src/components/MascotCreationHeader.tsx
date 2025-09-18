import React from 'react';
import { useNavigate } from 'react-router-dom';
import mcIcon from '@/assets/mc.svg';

interface HeaderProps {
  progress?: number;
}

export const Header: React.FC<HeaderProps> = ({ progress = 0 }) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <header className="w-full border-b border-gray-200">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Back Arrow */}
        <button className="p-2" onClick={handleBackClick}>
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={mcIcon} alt="MascotCraft" className="w-8 h-auto" />
          <span className="text-lg font-semibold text-black">MascotCraft</span>
        </div>
        
        {/* Hamburger Menu */}
        <button className="p-2">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      
      {/* Progress Bar - integrated directly below the nav */}
      {progress > 0 && (
        <div className="w-full h-1">
          <div 
            className="h-1 bg-blue-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </header>
  );
};
