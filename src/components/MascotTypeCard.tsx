import React from 'react';

interface MascotTypeCardProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  isSelected: boolean;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

const MascotTypeCard: React.FC<MascotTypeCardProps> = ({
  id,
  title,
  icon,
  isSelected,
  onSelect,
  disabled = false,
}) => {
  const handleClick = () => {
    if (!disabled) {
      onSelect(id);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!disabled && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onSelect(id);
    }
  };

  return (
    <div
      className={`bg-white border-2 rounded-2xl p-6 cursor-pointer transition-all hover:shadow-md min-h-[180px] flex flex-col items-center justify-center ${
        isSelected ? 'border-blue-500' : 'border-gray-200'
      } ${
        disabled ? 'opacity-50 cursor-not-allowed hover:shadow-none' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={isSelected}
      aria-label={`Select ${title} mascot type`}
      aria-disabled={disabled}
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-lg font-medium text-gray-900 text-center">
          {title}
        </span>
      </div>
    </div>
  );
};

export default MascotTypeCard;