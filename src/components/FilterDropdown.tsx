import React from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';

interface FilterDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ isOpen, onClose }) => {
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [selectedImageSize, setSelectedImageSize] = React.useState<string>('all');
  const [selectedRating, setSelectedRating] = React.useState<string>('all');

  const tags = [
    'Abstract', 'Architecture', 'Animals', 'Business', 'Fashion', 
    'Food', 'Landscape', 'Nature', 'People', 'Technology', 'Travel'
  ];

  const imageSizes = [
    { id: 'all', label: 'All' },
    { id: 'square', label: 'Square' },
    { id: 'landscape', label: 'Landscape' },
    { id: 'portrait', label: 'Portrait' }
  ];

  const ratings = [
    { id: 'all', label: 'All' },
    { id: 'liked', label: 'Liked' },
    { id: 'unrated', label: 'Unrated' }
  ];

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Dropdown */}
      <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-6">
        {/* Tags Section */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Tags</h3>
          <div className="grid grid-cols-2 gap-2">
            {tags.map((tag) => (
              <div key={tag} className="flex items-center space-x-2">
                <Checkbox
                  id={tag}
                  checked={selectedTags.includes(tag)}
                  onCheckedChange={() => handleTagToggle(tag)}
                />
                <label 
                  htmlFor={tag}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {tag}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Image Size Section */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Image Size</h3>
          <RadioGroup 
            value={selectedImageSize} 
            onValueChange={setSelectedImageSize}
            className="space-y-2"
          >
            {imageSizes.map((size) => (
              <div key={size.id} className="flex items-center space-x-2">
                <RadioGroupItem value={size.id} id={size.id} />
                <label 
                  htmlFor={size.id}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {size.label}
                </label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Rating Section */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Rating</h3>
          <RadioGroup 
            value={selectedRating} 
            onValueChange={setSelectedRating}
            className="space-y-2"
          >
            {ratings.map((rating) => (
              <div key={rating.id} className="flex items-center space-x-2">
                <RadioGroupItem value={rating.id} id={rating.id} />
                <label 
                  htmlFor={rating.id}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {rating.label}
                </label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterDropdown;