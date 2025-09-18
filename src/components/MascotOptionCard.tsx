import React from 'react';

interface MascotOptionCardProps {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
}

export const MascotOptionCard: React.FC<MascotOptionCardProps> = ({
  title,
  description,
  primaryButton,
  secondaryButton
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm h-full flex flex-col">
      <div className="flex-1">
        <h3 className="text-xl font-medium text-black mb-4">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
      
      <div className="flex gap-4 mt-12">
        <button
          onClick={primaryButton.onClick}
          className={`${
            primaryButton.variant === 'secondary'
              ? 'border border-gray-900 text-gray-900 hover:bg-gray-50'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          } px-6 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${secondaryButton ? 'flex-1' : 'w-full'}`}
          type="button"
        >
          {primaryButton.text}
        </button>
        
        {secondaryButton && (
          <button
            onClick={secondaryButton.onClick}
            className={`${
              secondaryButton.variant === 'secondary'
                ? 'border border-gray-900 text-gray-900 hover:bg-gray-50'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            } px-6 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap flex-1`}
            type="button"
          >
            {secondaryButton.text}
          </button>
        )}
      </div>
    </div>
  );
};
