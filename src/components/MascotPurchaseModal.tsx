import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface MascotPurchaseModalProps {
  isOpen: boolean;
  mascotImage: string;
  mascotTitle?: string;
  onClose: () => void;
  onBeginCreate: (mascotData: { image: string; title: string }) => void;
}

export const MascotPurchaseModal: React.FC<MascotPurchaseModalProps> = ({
  isOpen,
  mascotImage,
  mascotTitle = "Your Mascot",
  onClose,
  onBeginCreate
}) => {
  const [showFlip, setShowFlip] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Start flip animation after modal opens
      const timer = setTimeout(() => {
        setShowFlip(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setShowFlip(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBeginCreate = () => {
    onBeginCreate({ image: mascotImage, title: mascotTitle });
  };

  const handleModalClick = () => {
    handleBeginCreate();
  };

  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleBeginCreate();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in"
      onClick={handleModalClick}
    >
        <div 
          className={`relative w-80 h-96 cursor-pointer ${
            showFlip ? 'animate-scale-in' : 'opacity-0'
          }`}
          style={{ 
            transformStyle: 'preserve-3d',
            animation: showFlip ? 'flipIn 0.6s ease-out forwards' : undefined
          }}
          onClick={handleCardClick}
        >
          {/* Card */}
          <div className="absolute inset-0 bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center justify-center">
            {/* Close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>

            {/* Mascot Image */}
            <div className="w-32 h-32 mb-6 flex items-center justify-center">
              <img
                src={mascotImage}
                alt={mascotTitle}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Content */}
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Congratulations!
            </h2>
            <p className="text-gray-600 text-center mb-6">
              You now own this mascot
            </p>

            {/* Button */}
            <button
              onClick={handleCardClick}
              className="bg-[#006FEE] text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-600 transition-colors"
            >
              Begin To Create
            </button>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
            @keyframes flipIn {
              0% {
                transform: perspective(400px) rotateY(-90deg);
                opacity: 0;
              }
              40% {
                transform: perspective(400px) rotateY(-10deg);
              }
              70% {
                transform: perspective(400px) rotateY(10deg);
              }
              100% {
                transform: perspective(400px) rotateY(0deg);
                opacity: 1;
              }
            }
          `
        }} />
    </div>
  );
};