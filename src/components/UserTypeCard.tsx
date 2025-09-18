import React from 'react';

interface UserTypeCardProps {
  id: string;
  label: string;
  imageUrl: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const UserTypeCard: React.FC<UserTypeCardProps> = ({
  id,
  label,
  imageUrl,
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
      className={`bg-neutral-50 flex min-h-[202px] flex-col items-center whitespace-nowrap justify-center aspect-[1] grow shrink w-[162px] px-[18px] rounded-[17px] cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-[rgba(0,111,238,1)] border-solid border-4' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${label} as target user type`}
    >
      <div className="flex min-h-[164px] w-full max-w-[166px] flex-col items-center justify-between">
        <img
          src={imageUrl}
          alt={`${label} illustration`}
          className="aspect-[1] object-contain w-[133px] max-w-full"
        />
        <div className="flex items-center gap-3">
          <div className="text-zinc-900 self-stretch my-auto text-[19px] font-normal">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTypeCard;