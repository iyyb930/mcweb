import React, { useState, useRef, useEffect } from 'react';
import { Header } from './MascotCreationHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const IndustrySelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Progress: Assuming 4 steps total, currently on step 4
  const currentStep = 4;
  const totalSteps = 4;
  const progressPercentage = (currentStep / totalSteps) * 100;
  
  const allIndustries = [
    '3D Printing',
    'Academic',
    'Academy', 
    'Accessories',
    'Accommodation',
    'Accounting',
    'Administration',
    'Adventure',
    'Advertising',
    'Aerial Photography',
    'Aesthetics',
    'Agriculture',
    'Animals',
    'Animation',
    'Antique',
    'Architecture',
    'Art',
    'Automotive',
    'Beauty',
    'Clothing',
    'Consulting', 
    'Design',
    'Education',
    'Entertainment',
    'Fashion',
    'Finance',
    'Fitness',
    'Food',
    'Health',
    'Music',
    'Photography',
    'Real Estate',
    'Restaurant',
    'Sport',
    'Technology',
    'Travel'
  ];

  const filteredIndustries = allIndustries.filter(industry =>
    industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleContinue = () => {
    // Navigate to user type selection page
    navigate('/user-type-selection');
  };

  const handleIndustrySelect = (industry: string) => {
    setSelectedIndustry(industry);
    setSearchTerm(industry);
    setIsInputFocused(false);
    inputRef.current?.blur();
  };

  const handleInputFocus = () => {
    setIsInputFocused(true);
  };

  const handleInputBlur = (e: React.FocusEvent) => {
    // Don't close if clicking on dropdown
    if (e.relatedTarget && (e.relatedTarget as HTMLElement).closest('[data-dropdown]')) {
      return;
    }
    setTimeout(() => setIsInputFocused(false), 200);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSelectedIndustry(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdownElement = document.querySelector('[data-dropdown]');
      if (inputRef.current && 
          !inputRef.current.contains(event.target as Node) &&
          !dropdownElement?.contains(event.target as Node)) {
        setIsInputFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header progress={progressPercentage} />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-black mb-4">
              Pick your industry
            </h1>
            <p className="text-gray-600 text-lg">
              Knowing your industry will help us pick symbols, colors, and more.
            </p>
          </div>
          <button
            onClick={handleContinue}
            disabled={!searchTerm.trim()}
            className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
              searchTerm.trim() 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Continue
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Input Section */}
        <div className="relative">
          <div className="relative">
            <Input
              ref={inputRef}
              placeholder="Restaurant, Consulting, Beauty, Photography, Fitness..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              className="w-full h-16 pl-4 pr-10 rounded-xl border-gray-200 text-gray-700 placeholder:text-gray-400 bg-gray-50 text-lg"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          {/* Industry Dropdown */}
          {isInputFocused && (
            <div 
              data-dropdown 
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50"
            >
              <ScrollArea className="max-h-96">
                <div className="p-2">
                  {filteredIndustries.map((industry, index) => (
                    <button
                      key={index}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleIndustrySelect(industry);
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-colors duration-200 ${
                        selectedIndustry === industry 
                          ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      {industry}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};