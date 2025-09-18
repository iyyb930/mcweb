import React, { useState } from 'react';
import { ChevronDown, Download, Trash2 } from 'lucide-react';
import FilterDropdown from './FilterDropdown';

interface FilterBarProps {
  selectedCount?: number;
  onBatchAction?: (action: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  selectedCount = 0, 
  onBatchAction 
}) => {
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleActionClick = (action: string) => {
    onBatchAction?.(action);
    setIsActionsOpen(false);
  };

  return (
    <div className="flex flex-col items-start gap-3 relative">
      <div className="flex items-center gap-4 self-stretch relative px-1 py-1.5 max-sm:flex-col max-sm:items-start max-sm:gap-3">
        <div className="flex items-center gap-3 self-stretch relative max-sm:flex-col max-sm:items-start max-sm:w-full">
          <div className="flex items-center gap-4 self-stretch relative max-sm:w-full max-sm:justify-start">
            <div className="relative">
              <button 
                className="flex h-8 justify-center items-center gap-3 relative bg-zinc-100 px-3 py-0 rounded-lg hover:bg-zinc-200 transition-colors"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"filter-icon\" style=\"display: flex; width: 16px; height: 16px; padding: 2.667px 1.333px; justify-content: center; align-items: center; position: relative\"> <path d=\"M6.33398 9.33366C6.86442 9.33366 7.37313 9.54437 7.7482 9.91945C8.12327 10.2945 8.33398 10.8032 8.33398 11.3337C8.33398 11.8641 8.12327 12.3728 7.7482 12.7479C7.37313 13.1229 6.86442 13.3337 6.33398 13.3337C5.80355 13.3337 5.29484 13.1229 4.91977 12.7479C4.5447 12.3728 4.33398 11.8641 4.33398 11.3337C4.33398 10.8032 4.5447 10.2945 4.91977 9.91945C5.29484 9.54437 5.80355 9.33366 6.33398 9.33366ZM9.66732 2.66699C9.40467 2.66699 9.1446 2.71872 8.90195 2.81923C8.6593 2.91974 8.43882 3.06706 8.2531 3.25278C8.06739 3.4385 7.92007 3.65897 7.81956 3.90163C7.71905 4.14428 7.66732 4.40435 7.66732 4.66699C7.66732 4.92964 7.71905 5.18971 7.81956 5.43236C7.92007 5.67501 8.06739 5.89549 8.2531 6.08121C8.43882 6.26692 8.6593 6.41424 8.90195 6.51475C9.1446 6.61526 9.40467 6.66699 9.66732 6.66699C10.1978 6.66699 10.7065 6.45628 11.0815 6.08121C11.4566 5.70613 11.6673 5.19743 11.6673 4.66699C11.6673 4.13656 11.4566 3.62785 11.0815 3.25278C10.7065 2.87771 10.1978 2.66699 9.66732 2.66699Z\" stroke=\"#A1A1AA\" stroke-width=\"1.5\"></path> <path d=\"M10.0007 11.3063H14.6673M6.00065 4.63965H1.33398M1.33398 11.3063H2.66732M14.6673 4.63965H13.334\" stroke=\"#A1A1AA\" stroke-width=\"1.5\" stroke-linecap=\"round\"></path> </svg>",
                    }}
                  />
                </div>
                <span className="text-zinc-800 text-xs font-normal leading-4">Filter</span>
              </button>
              
              <FilterDropdown 
                isOpen={isFilterOpen} 
                onClose={() => setIsFilterOpen(false)} 
              />
            </div>
            <button className="flex h-8 justify-center items-center gap-3 relative bg-zinc-100 px-3 py-0 rounded-lg hover:bg-zinc-200 transition-colors">
              <div>
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"sort-icon\" style=\"width: 16px; height: 16px; position: relative\"> <path d=\"M14.6673 4.66699H1.33398M12.6673 8.00033H3.33398M10.6673 11.3337H5.33398\" stroke=\"#A1A1AA\" stroke-width=\"1.5\" stroke-linecap=\"round\"></path> </svg>",
                  }}
                />
              </div>
              <span className="text-zinc-800 text-xs font-normal leading-4">Sort</span>
            </button>
          </div>
          {/* Selection count and actions - only show when items are selected */}
          {selectedCount > 0 && (
            <>
              <div className="w-px h-5 relative bg-zinc-200" />
              <div className="flex h-8 justify-center items-center gap-3 relative bg-blue-50 border border-blue-200 px-3 py-0 rounded-lg">
                <span className="text-blue-800 text-xs font-medium leading-4">
                  {selectedCount} Selected
                </span>
              </div>
              <div className="relative">
                <button
                  className="flex h-8 justify-center items-center gap-3 relative bg-blue-600 text-white px-3 py-0 rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => setIsActionsOpen(!isActionsOpen)}
                  aria-expanded={isActionsOpen}
                  aria-haspopup="true"
                >
                  <span className="text-xs font-medium leading-4">
                    Selected Actions
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isActionsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                {isActionsOpen && (
                  <div className="absolute top-full right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="py-2">
                      <button
                        onClick={() => handleActionClick('download')}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <Download className="w-4 h-4 mr-3" />
                        Download Selected
                      </button>
                      <button
                        onClick={() => handleActionClick('delete')}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 mr-3" />
                        Delete Selected
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      
      {/* Click outside to close dropdown */}
      {isActionsOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsActionsOpen(false)}
        />
      )}
    </div>
  );
};

export default FilterBar;
