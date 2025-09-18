import React, { useEffect, useState } from 'react';

interface MascotFlyAnimationProps {
  mascotImage: string;
  mascotTitle: string;
  isPlaying: boolean;
  onComplete: () => void;
}

export const MascotFlyAnimation: React.FC<MascotFlyAnimationProps> = ({
  mascotImage,
  mascotTitle,
  isPlaying,
  onComplete
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      setIsVisible(true);
      
      // Complete animation after 1 second
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [isPlaying, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none">
      <div 
        className="absolute w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          animation: 'flyToSidebar 1s ease-in-out forwards'
        }}
      >
        <img
          src={mascotImage}
          alt={mascotTitle}
          className="w-12 h-12 object-contain"
        />
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes flyToSidebar {
            0% {
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%) scale(1);
              opacity: 1;
            }
            100% {
              left: 84px;
              top: 120px;
              transform: translate(-50%, -50%) scale(0.8);
              opacity: 0;
            }
          }
        `
      }} />
    </div>
  );
};