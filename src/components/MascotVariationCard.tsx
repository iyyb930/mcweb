import React from 'react';

interface MascotOptionCardProps {
  id: string;
  name: string;
  description: string;
  personality: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const MascotOptionCard: React.FC<MascotOptionCardProps> = ({
  id,
  name,
  description,
  personality,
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
      className={`bg-white border-2 rounded-2xl p-6 cursor-pointer transition-all hover:shadow-md min-h-[240px] flex flex-col ${
        isSelected ? 'border-blue-500' : 'border-gray-200'
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${name} mascot option`}
    >
      <div className="flex-1">
        <h3 className="text-xl font-bold text-black mb-4">
          {name}
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-4">
          {description}
        </p>
        <p className="text-sm text-gray-500 leading-relaxed">
          {personality}
        </p>
      </div>
    </div>
  );
};

export default MascotOptionCard;