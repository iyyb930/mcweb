import React, { useState, useRef, useEffect } from 'react';
import { ReferenceTemplate } from './ReferenceTemplate';
import { TemplateSettingsOverlay } from './TemplateSettingsOverlay';
import { FilterOverlay } from './FilterOverlay';
import { Input } from '@/components/ui/input';
import { Search, ChevronLeft, ChevronRight, X, Filter } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [credits] = useState(35);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettingsOverlay, setShowSettingsOverlay] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [showFilterOverlay, setShowFilterOverlay] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -100, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 100, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    checkScrollability();
    const handleResize = () => checkScrollability();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCreate = () => {
    console.log('Creating asset with:', { selectedCharacters, selectedTemplate, prompt });
  };

  const handleTemplateSelect = (template: string) => {
    setSelectedTemplate(template);
    setShowSettingsOverlay(true);
  };

  // Force rebuild - tags for search functionality
  const tags = ['教育', '科技', '医疗', '金融', '娱乐', '体育', '旅游', '美食'];

  return (
    <aside className="bg-zinc-100 w-[300px] h-screen flex flex-col">
      <main className={`flex-1 overflow-y-auto scrollbar-hide relative ${showFilterOverlay ? 'pointer-events-none' : ''}`}>
        {/* Sticky Header with Search and Tabs */}
        <div className="sticky top-0 bg-zinc-100 z-10 px-3 pt-4">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="搜索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-20 bg-white border border-gray-300 rounded-full h-10"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-12 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            )}
            <button
              onClick={() => setShowFilterOverlay(true)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Filter options"
            >
              <Filter className="w-4 h-4" />
              {filterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-xs font-medium rounded-full flex items-center justify-center leading-none">
                  {filterCount}
                </span>
              )}
            </button>
            
            {/* Filter Overlay */}
            <FilterOverlay
              isOpen={showFilterOverlay}
              onClose={() => setShowFilterOverlay(false)}
              onFilterChange={setFilterCount}
            />
          </div>

          {/* Tag Navigation with Arrows */}
          <div className="relative flex items-center mb-4">
            {/* Left Arrow */}
            {canScrollLeft && (
              <button
                onClick={scrollLeft}
                className="absolute left-0 z-20 w-8 h-8 flex items-center justify-center bg-zinc-100 hover:bg-gray-200 rounded-full shadow-sm transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
            )}
            
            {/* Scrollable Tags Container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-1 overflow-x-auto scrollbar-hide pl-0 pr-6"
              onScroll={checkScrollability}
              onWheel={(e) => {
                e.currentTarget.scrollLeft += e.deltaY;
                e.preventDefault();
              }}
            >
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Right Arrow */}
            {canScrollRight && (
              <button
                onClick={scrollRight}
                className="absolute right-0 z-20 w-8 h-8 flex items-center justify-center bg-zinc-100 hover:bg-gray-200 rounded-full shadow-sm transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className={`px-3 pb-4 ${showFilterOverlay ? 'pointer-events-none' : ''}`}>
          {/* Reference Template Section */}
          <div>
            <ReferenceTemplate
              selectedTemplate={selectedTemplate}
              onTemplateSelect={handleTemplateSelect}
            />
          </div>
        </div>

        {/* Settings Overlay */}
        <TemplateSettingsOverlay
          isOpen={showSettingsOverlay}
          onClose={() => setShowSettingsOverlay(false)}
          selectedCharacters={selectedCharacters}
          onCharacterSelect={setSelectedCharacters}
          prompt={prompt}
          onPromptChange={setPrompt}
        />

      </main>

      <footer className="w-full p-3 bg-zinc-100 border-t border-zinc-200">
        <button
          onClick={handleCreate}
          disabled={!selectedTemplate}
          className={`min-w-20 justify-center items-center flex min-h-10 w-full gap-2 overflow-hidden pl-[88px] pr-[87px] py-2 rounded-xl max-md:px-5 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            selectedTemplate 
              ? 'bg-[#006FEE] hover:bg-[#005bb5] focus:ring-[#006FEE] cursor-pointer' 
              : 'bg-gray-300 cursor-not-allowed'
          }`}
          aria-label={`Create asset (${credits} credits remaining)${!selectedTemplate ? ' - Select a template first' : ''}`}
        >
          <span className={`text-base font-bold leading-none self-stretch my-auto ${
            selectedTemplate ? 'text-white' : 'text-gray-500'
          }`}>
            Create
          </span>
          <div className="self-stretch flex items-center text-xs font-medium leading-6 w-10 my-auto">
            <img
              src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/060d70e74e03ab3fe98d3f903821f5e112cbe08c?placeholderIfAbsent=true"
              alt="Credits icon"
              className={`aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto ${
                selectedTemplate ? 'opacity-100' : 'opacity-50'
              }`}
            />
            <span className={`self-stretch w-6 my-auto ${
              selectedTemplate ? 'text-white' : 'text-gray-500'
            }`}>{credits}</span>
          </div>
        </button>
      </footer>
    </aside>
  );
};
