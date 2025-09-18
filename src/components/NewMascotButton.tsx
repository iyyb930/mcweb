import React, { useState } from 'react';

interface NewMascotButtonProps {
  onClick?: () => void;
}

export const NewMascotButton: React.FC<NewMascotButtonProps> = ({ onClick }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      onClick?.();
      // Simulate API call or navigation
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className="min-w-20 justify-center items-center self-stretch flex min-h-10 gap-2 overflow-hidden text-white bg-[#006FEE] my-auto px-4 py-2.5 rounded-xl hover:bg-[#005bb5] transition-colors disabled:opacity-50"
      onClick={handleClick}
      disabled={isLoading}
      aria-label="Create new mascot"
    >
      <img
        src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/cd355a0dab99c7f6da868baee9b10ddb417b8d69?placeholderIfAbsent=true"
        className="aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto"
        alt=""
        aria-hidden="true"
      />
      <span className="self-stretch my-auto">
        {isLoading ? 'Creating...' : 'New Mascot'}
      </span>
    </button>
  );
};
