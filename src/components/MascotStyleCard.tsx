import React from 'react';

interface MascotStyleCardProps {
  id: string;
  imageUrl: string;
  style: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

const MascotStyleCard: React.FC<MascotStyleCardProps> = ({
  id,
  imageUrl,
  style,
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
      className={`bg-gray-100 flex flex-col items-center justify-center aspect-square rounded-xl cursor-pointer transition-all hover:shadow-md min-h-[150px] ${
        isSelected ? 'border-blue-600 border-solid border-4' : 'border-transparent border-4'
      } ${
        disabled ? 'opacity-50 cursor-not-allowed hover:shadow-none' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={isSelected}
      aria-label={`Select ${style} mascot style`}
      aria-disabled={disabled}
    >
      <div className="flex w-full h-full flex-col items-center justify-center">
        <img
          src={imageUrl}
          alt={`${style} mascot illustration`}
          className="w-full h-full object-cover rounded-xl"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default MascotStyleCard;