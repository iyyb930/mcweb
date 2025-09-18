import React, { useState } from 'react';
import { Filter, Heart } from 'lucide-react';
import NavigationTabs from './NavigationTabs';
import TemplateCard from './TemplateCard';
import { FilterOverlay } from './FilterOverlay';

interface CommunitySectionProps {
  className?: string;
}

const CommunitySection: React.FC<CommunitySectionProps> = ({ className = '' }) => {
  const [showFilterOverlay, setShowFilterOverlay] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (templateId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(templateId)) {
        newFavorites.delete(templateId);
      } else {
        newFavorites.add(templateId);
      }
      return newFavorites;
    });
  };
  return (
    <section className={`w-full mt-6 ${className}`}>
      <div className="flex min-h-[655px] w-full gap-[22px] flex-wrap px-5 pb-2">
        <div className="min-w-60 grow shrink w-[868px] max-md:max-w-full">
          <header className="flex w-full items-center text-xl text-zinc-900 font-bold leading-9 max-md:max-w-full">
            <div className="self-stretch w-[227px] my-auto">
              <div className="w-full pr-10 max-md:pr-5">
                <h2 className="text-zinc-900">From the Comunity</h2>
              </div>
            </div>
          </header>
          
          <div className="flex w-full items-stretch justify-between font-normal mt-2 max-md:max-w-full">
            <div className="flex-1 min-w-0">
              <NavigationTabs />
            </div>
            
            <div className="flex items-center gap-4 text-xs text-zinc-800 whitespace-nowrap leading-none h-full ml-4">
              <div className="relative">
                <button 
                  onClick={() => setShowFilterOverlay(true)}
                  className="justify-center items-center self-stretch flex min-h-8 gap-3 bg-zinc-100 my-auto px-3 rounded-lg hover:bg-zinc-200 transition-colors relative"
                >
                  <Filter className="w-4 h-4" />
                  {filterCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-xs font-medium rounded-full flex items-center justify-center leading-none">
                      {filterCount}
                    </span>
                  )}
                  <div className="text-zinc-800 self-stretch my-auto">
                    Filter
                  </div>
                </button>
                
                {/* Filter Overlay */}
                {showFilterOverlay && (
                  <div className="absolute top-full right-0 mt-1 w-80 z-[100]">
                    <FilterOverlay
                      isOpen={showFilterOverlay}
                      onClose={() => setShowFilterOverlay(false)}
                      onFilterChange={setFilterCount}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full">
          <div className="columns-3 md:columns-4 gap-2 space-y-2">
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[200px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart 
                      className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                        favorites.has(1) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(1);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 1</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[320px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(2) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(2);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 2</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[280px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(3) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(3);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 3</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[180px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(4) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(4);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 4</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[250px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(5) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(5);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 5</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[220px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(6) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(6);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 6</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[300px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(7) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(7);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 7</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[160px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(8) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(8);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 8</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[240px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(9) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(9);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 9</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="break-inside-avoid mb-4">
              <div className="relative w-full h-[350px] bg-white rounded-[14px] border border-gray-200 group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300">
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <Heart 
                       className={`w-5 h-5 text-white hover:scale-110 transition-transform cursor-pointer ${
                         favorites.has(10) ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'
                       }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(10);
                      }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between backdrop-blur-[10px] bg-white/90 p-3 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-900">Template 10</div>
                    <button className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors">
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
