import React, { useState, useRef, useEffect } from 'react';

interface PromptInputProps {
  onSubmit?: (prompt: string) => void;
  placeholder?: string;
  isLoading?: boolean;
  disabled?: boolean;
}

interface DescriptionOption {
  id: string;
  title: string;
  description: string;
  isSelected?: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ 
  onSubmit,
  placeholder = "Describe the content you want to add, delete, or change...",
  isLoading = false,
  disabled = false
}) => {
  const [prompt, setPrompt] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>('1');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const descriptionOptions: DescriptionOption[] = [
    {
      id: '1',
      title: 'Labubu',
      description: 'Friendly cartoon sprout with two large leaves that have glowing green printed circuit board (PCB) patterns, smiling and waving enthusiastically, modern 3D render, sleek and glossy finish, tech-inspired design, on a solid white background, isolated character, full body view, character design sheet, no text, no letters...',
      isSelected: selectedOption === '1'
    },
    {
      id: '2', 
      title: 'Tech Robot',
      description: 'Cute robotic mascot with LED eyes and metallic finish, designed for technology companies, modern and friendly appearance with rounded edges, silicon valley inspired design...',
      isSelected: selectedOption === '2'
    },
    {
      id: '3',
      title: 'Green Eco',
      description: 'Environmental friendly character with leaf patterns, representing sustainability and eco-consciousness, natural green colors with organic shapes...',
      isSelected: selectedOption === '3'
    },
    {
      id: '4',
      title: 'Business Pro',
      description: 'Professional mascot in business attire, suitable for corporate and professional services, clean and trustworthy appearance with modern styling...',
      isSelected: selectedOption === '4'
    }
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && onSubmit && !disabled && !isLoading) {
      onSubmit(prompt.trim());
      // 不清空输入框，让用户可以继续使用或修改
    }
  };

  const handleSendClick = () => {
    if (prompt.trim() && onSubmit && !disabled && !isLoading) {
      onSubmit(prompt.trim());
      // 不清空输入框，让用户可以继续使用或修改
    }
  };

  const handleOptionSelect = (option: DescriptionOption) => {
    setSelectedOption(option.id);
    setPrompt(option.description);
    setShowOptions(false);
  };

  const toggleOptions = () => {
    setShowOptions(!showOptions);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] bg-zinc-100 self-stretch flex min-h-14 min-w-60 gap-3 flex-wrap flex-1 shrink basis-[0%] my-auto p-3 rounded-[14px] max-md:max-w-full">
        <div className="self-stretch flex min-w-60 gap-[40px_100px] text-xs text-zinc-500 font-normal leading-4 justify-between flex-wrap grow shrink w-[722px] my-auto max-md:max-w-full">
          <div className="flex min-w-60 gap-[40px_100px] w-[415px]">
            <div className="flex min-w-60 w-full items-center gap-3 flex-1 shrink basis-[0%]">
              <div className="self-stretch flex min-w-60 w-[341px] items-center gap-2 my-auto">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={placeholder}
                  className="text-zinc-500 self-stretch w-[341px] my-auto bg-transparent border-none outline-none placeholder-zinc-500"
                  aria-label="Mascot description input"
                />
              </div>
            </div>
          </div>
          <div className="bg-blend-difference flex min-h-5" />
        </div>
        <button
          type="button"
          onClick={toggleOptions}
          className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto hover:opacity-70 transition-opacity"
          aria-label="Show description options"
        >
          <img
            src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/9472bfe075244c0464da70b44644c57bb4d68410?placeholderIfAbsent=true"
            alt="Options"
            className="w-full h-full"
          />
        </button>
        <div className="self-stretch flex items-stretch gap-3 justify-center grow shrink w-[27px] my-auto">
          <button
            type="button"
            onClick={handleSendClick}
            disabled={disabled || isLoading || !prompt.trim()}
            className={`min-w-8 justify-center items-center flex w-8 overflow-hidden h-8 px-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all ${
              disabled || isLoading || !prompt.trim()
                ? 'bg-gray-300 cursor-not-allowed opacity-50'
                : 'bg-[#006FEE] hover:bg-blue-600'
            }`}
            aria-label="Send prompt"
          >
            {isLoading ? (
              <div className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <img
                src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/795a47007cbaa3c6cbd371b3f7d9e70586ae4cc9?placeholderIfAbsent=true"
                alt="Send"
                className="aspect-[1] object-contain w-5 self-stretch my-auto"
              />
            )}
          </button>
        </div>
      </form>

      {/* Options Dropdown */}
      {showOptions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-[0_4px_24px_0_rgba(0,0,0,0.1)] border border-gray-100 z-50 max-h-96 overflow-y-auto">
          <div className="p-4 space-y-3">
            {descriptionOptions.map((option) => (
              <div
                key={option.id}
                onClick={() => handleOptionSelect(option)}
                className={`p-4 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${
                  option.isSelected ? 'border-2 border-blue-500 bg-blue-50' : 'border border-gray-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{option.title}</h3>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {option.description}
                </p>
              </div>
            ))}
            <div className="text-center py-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">🤔 No favorites?</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
