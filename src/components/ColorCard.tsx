import React from 'react';

interface ColorCardProps {
  id: string;
  name: string;
  gradient: string;
  bgColor: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const ColorCard: React.FC<ColorCardProps> = ({
  id,
  name,
  gradient,
  bgColor,
  isSelected,
  onSelect,
}) => {
  const handleClick = () => {
    onSelect(id);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(id);
    }
  };

  return (
    <div
      className={`relative cursor-pointer transition-all hover:scale-105 ${
        isSelected ? 'ring-4 ring-blue-500 rounded-2xl' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${name} color`}
    >
      <div className={`w-full h-32 rounded-2xl ${gradient} flex items-center justify-center shadow-lg`}>
        <span className="text-white text-2xl font-medium text-center drop-shadow-lg">
          {name}
        </span>
      </div>
    </div>
  );
};

export default ColorCard;