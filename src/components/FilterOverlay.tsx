import React, { useState, useEffect, useRef } from 'react';
import { Checkbox } from '@/components/ui/checkbox';

interface FilterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterChange?: (count: number) => void;
}

export const FilterOverlay: React.FC<FilterOverlayProps> = ({ isOpen, onClose, onFilterChange }) => {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [isFreeSelected, setIsFreeSelected] = useState(false);
  const [isPremiumSelected, setIsPremiumSelected] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      // Use setTimeout to avoid immediate closure
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 100);
      
      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const colors = [
    { name: 'gradient', class: 'bg-gradient-to-r from-purple-500 via-pink-500 to-green-400' },
    { name: 'gray', class: 'bg-gray-600' },
    { name: 'blue', class: 'bg-blue-500' },
    { name: 'lightBlue', class: 'bg-sky-400' },
    { name: 'cyan', class: 'bg-cyan-400' },
    { name: 'green', class: 'bg-green-500' },
    { name: 'lime', class: 'bg-lime-400' },
    { name: 'yellow', class: 'bg-yellow-400' },
    { name: 'orange', class: 'bg-orange-500' },
    { name: 'red', class: 'bg-red-500' },
    { name: 'pink', class: 'bg-pink-500' },
    { name: 'purple', class: 'bg-purple-500' },
    { name: 'white', class: 'bg-white border-2 border-gray-200' },
    { name: 'black', class: 'bg-black' },
  ];

  const handleColorSelect = (colorName: string, event?: React.MouseEvent) => {
    if (event) {
      event.stopPropagation();
    }
    const newColors = selectedColors.includes(colorName) 
      ? selectedColors.filter(c => c !== colorName)
      : [...selectedColors, colorName];
    setSelectedColors(newColors);
    updateFilterCount(newColors, isFreeSelected, isPremiumSelected);
  };

  const handleClearAll = () => {
    setSelectedColors([]);
    setIsFreeSelected(false);
    setIsPremiumSelected(false);
    updateFilterCount([], false, false);
  };

  const updateFilterCount = (colors: string[], free: boolean, premium: boolean) => {
    const count = colors.length + (free ? 1 : 0) + (premium ? 1 : 0);
    onFilterChange?.(count);
  };

  const handleFreeChange = (checked: boolean) => {
    setIsFreeSelected(checked);
    updateFilterCount(selectedColors, checked, isPremiumSelected);
  };

  const handlePremiumChange = (checked: boolean) => {
    setIsPremiumSelected(checked);
    updateFilterCount(selectedColors, isFreeSelected, checked);
  };

  const getFilterCount = () => {
    return selectedColors.length + (isFreeSelected ? 1 : 0) + (isPremiumSelected ? 1 : 0);
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={dropdownRef}
      className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-[100] max-h-[70vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
        {/* Colors Section */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-3">颜色</h3>
          <div className="grid grid-cols-7 gap-2">
            {colors.map((color, index) => (
              <button
                key={color.name}
                onClick={(e) => handleColorSelect(color.name, e)}
                className={`w-8 h-8 rounded-full ${color.class} ${
                  selectedColors.includes(color.name) 
                    ? 'ring-2 ring-blue-500 ring-offset-1' 
                    : 'hover:scale-105'
                } transition-all duration-200 ${
                  index === 0 ? 'flex items-center justify-center' : ''
                }`}
              >
                {index === 0 && (
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-bold">+</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Price Section */}
        <div className="px-4 pb-4 border-t border-gray-100">
          <h3 className="text-sm font-medium text-gray-900 mb-3 mt-3">价格</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <Checkbox
                checked={isFreeSelected}
                onCheckedChange={(checked) => handleFreeChange(checked === true)}
                className="w-4 h-4"
              />
              <span className="text-gray-700">免费</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <Checkbox
                checked={isPremiumSelected}
                onCheckedChange={(checked) => handlePremiumChange(checked === true)}
                className="w-4 h-4"
              />
              <span className="text-gray-700 flex items-center gap-1">
                高级版
                <span className="text-yellow-500 text-xs">👑</span>
              </span>
            </label>
          </div>
        </div>

        {/* Clear All Button */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleClearAll}
            className={`w-full py-2 px-3 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors text-sm ${
              getFilterCount() > 0 ? 'text-gray-700' : 'text-gray-400'
            }`}
          >
            清除全部 ({getFilterCount()})
          </button>
        </div>
      </div>
    );
  };