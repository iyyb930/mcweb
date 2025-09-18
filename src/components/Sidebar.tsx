import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Plus, Grid3X3 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';
import { useSidebarWidth } from '@/hooks/useSidebarWidth';
import mcIcon from '../assets/mc.svg';
interface SidebarProps {
  className?: string;
  newMascotData?: {image: string; title: string} | null;
  selectedMascotId?: number | null;
  onMascotAdded?: () => void;
}
const Sidebar: React.FC<SidebarProps> = ({
  className = '',
  newMascotData,
  selectedMascotId,
  onMascotAdded
}) => {
  const location = useLocation();
  const {
    isCollapsed,
    widthClass,
    toggleCollapsed
  } = useSidebarWidth();
  const [selectedMascot, setSelectedMascot] = useState<{id: number; name: string; avatar: string} | null>(null);
  const [createCount, setCreateCount] = useState(5);
  const [highlightedMascot, setHighlightedMascot] = useState<number | null>(null);
  const [mascots, setMascots] = useState([{
    id: 1,
    name: 'Taylor mallis',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }, {
    id: 2,
    name: 'Alex Johnson',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }, {
    id: 3,
    name: 'Sarah Connor',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }, {
    id: 4,
    name: 'Mike Davis',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }, {
    id: 5,
    name: 'Emma Wilson',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }, {
    id: 6,
    name: 'John Smith',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/020a2185ec2e51f481c61efec5cfa49d23dea0ff?placeholderIfAbsent=true'
  }]);

  // Add new mascot when provided
  useEffect(() => {
    if (newMascotData && selectedMascotId) {
      const newMascot = {
        id: selectedMascotId,
        name: newMascotData.title,
        avatar: newMascotData.image
      };
      
      setMascots(prev => [newMascot, ...prev]);
      setSelectedMascot(newMascot);
      setHighlightedMascot(selectedMascotId);
      
      // Clear highlight after animation
      setTimeout(() => {
        setHighlightedMascot(null);
      }, 2000);
      
      onMascotAdded?.();
    }
  }, [newMascotData, selectedMascotId, onMascotAdded]);
  return <aside className={`h-screen flex flex-col overflow-hidden transition-all duration-500 ease-in-out ${widthClass} bg-zinc-100 ${isCollapsed ? 'px-3 pt-1 pb-3' : 'px-3 pt-3 pb-6'} max-md:px-5 ${className} z-50 relative`}>
      <header className={`flex items-center text-lg text-black font-bold whitespace-nowrap transition-all duration-500 ease-in-out ${isCollapsed ? 'w-11 mx-auto justify-center h-[44px] mt-2' : 'w-full text-center justify-center h-[44px]'}`}>
        <div className={`flex items-center ${isCollapsed ? 'w-full justify-center' : 'gap-1 justify-center'}`}>
          <img src={mcIcon} alt="MascotCraft" className="w-7 h-auto" />
          {!isCollapsed && <div className="flex items-center justify-center w-28 ml-1">
              <div>MascotCraft</div>
            </div>}
        </div>
      </header>
      
      <div className="flex-1 w-full mt-4 max-md:mt-3 flex flex-col">
        <div className={`${isCollapsed ? 'w-11 mx-auto' : 'w-full'}`}>
          <Popover>
            <PopoverTrigger asChild>
              <div className={`flex items-center w-full rounded-xl transition-all duration-500 ease-in-out cursor-pointer hover:bg-zinc-50 ${isCollapsed ? 'p-2 justify-center' : 'border border-zinc-200 px-3 py-2 justify-between'}`}>
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
                  <div className={`bg-zinc-700 flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                    highlightedMascot === selectedMascot?.id ? 'animate-pulse scale-110' : ''
                  }`}>
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                      selectedMascot ? 'bg-zinc-400' : 'bg-zinc-300'
                    }`}>
                      {selectedMascot ? (
                        <img src={selectedMascot.avatar} className="w-full h-full object-cover rounded-full" alt="User avatar" />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-zinc-500" />
                      )}
                    </div>
                  </div>
                  {!isCollapsed && <div className="flex flex-col justify-center">
                      <div className="text-zinc-400 text-[10px] font-normal leading-[1.6]">
                        Personal
                      </div>
                      <div className="text-[#11181C] text-sm font-medium leading-none">
                        {selectedMascot 
                          ? (selectedMascot.name.length > 10 ? selectedMascot.name.substring(0, 8) + '...' : selectedMascot.name)
                          : 'No mascot selected'
                        }
                      </div>
                    </div>}
                </div>
                {!isCollapsed && <img src="https://api.builder.io/api/v1/image/assets/TEMP/216c65a1c90670c07c2723ccb50ba5c0cf6e8f65?placeholderIfAbsent=true" className="w-4 h-4" alt="Dropdown arrow" />}
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[240px] p-0 bg-white border border-zinc-200 shadow-lg rounded-2xl" align="start" side="bottom" sideOffset={4}>
              <div className="flex items-center justify-between p-4 border-b border-zinc-100">
                <div className="flex gap-1">
                  <button className="px-3 py-1.5 text-sm font-medium bg-zinc-100 text-zinc-900 rounded-lg">
                    Personal
                  </button>
                  <button className="px-3 py-1.5 text-sm font-medium text-zinc-500 hover:bg-zinc-50 rounded-lg">Open Source</button>
                </div>
              </div>
              
              <ScrollArea className="h-[308px] min-h-[168px]">
                <div className="p-2">
                  {mascots.length > 0 ? mascots.map(mascot => <div key={mascot.id} onClick={() => setSelectedMascot(mascot)} className={`flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100 cursor-pointer ${selectedMascot?.id === mascot.id ? 'bg-zinc-100' : ''}`}>
                      <div className={`bg-zinc-700 flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                        highlightedMascot === mascot.id ? 'animate-pulse scale-110' : ''
                      }`}>
                        <div className="bg-zinc-400 flex items-center justify-center w-10 h-10 rounded-full">
                          <img src={mascot.avatar} className="w-full h-full object-cover rounded-full" alt="Mascot avatar" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <div className="text-sm font-medium text-zinc-900">{mascot.name}</div>
                      </div>
                    </div>) : <div className="flex items-center justify-center h-[168px] text-zinc-500 text-sm">
                      no mascot
                    </div>}
                </div>
              </ScrollArea>
              
              <div className="flex items-center justify-around p-3 border-t border-zinc-100">
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-zinc-600">
                  <Grid3X3 className="w-4 h-4" />
                  View All
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-zinc-600">
                  <Plus className="w-4 h-4" />
                  Create
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <nav className={`flex-1 whitespace-nowrap mt-12 max-md:mt-10 space-y-1 ${isCollapsed ? 'w-11 flex flex-col items-center' : 'w-full'}`}>
            <Link to="/" className={`relative flex items-center justify-center ${isCollapsed ? 'w-11 h-11 mx-auto' : 'w-full h-11'} rounded-[14px] transition-all duration-500 ease-in-out ${location.pathname === '/' ? 'bg-zinc-200 text-zinc-700' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              <div className={`flex items-center w-6 h-6 justify-center ${isCollapsed ? '' : 'ml-3'}`}>
                <Home className="w-6 h-6" />
              </div>
              {!isCollapsed && <div className="flex items-center justify-between flex-1 ml-3 mr-3">
                  <div className="text-sm font-medium leading-none">
                    <div>Home</div>
                  </div>
                  <div className={`flex items-center justify-center min-h-6 text-xs text-white font-normal leading-none w-6 h-6 rounded-full opacity-0`}>
                    <div>3</div>
                  </div>
                </div>}
            </Link>
            
            <Link to="/create" className={`relative flex items-center justify-center ${isCollapsed ? 'w-11 h-11 mx-auto' : 'w-full h-11'} rounded-[14px] transition-all duration-500 ease-in-out ${location.pathname === '/create' ? 'bg-zinc-200 text-zinc-700' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              {isCollapsed && createCount > 0 && <div className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-normal leading-none">
                  {createCount}
                </div>}
              <div className={`flex items-center w-6 h-6 justify-center ${isCollapsed ? '' : 'ml-3'}`}>
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/c1cfff9d3bc37beb1425dd409365a92f5118ddaf?placeholderIfAbsent=true" className="w-6 h-6" alt="Create icon" />
              </div>
              {!isCollapsed && <div className="flex items-center justify-between flex-1 ml-3 mr-3">
                  <div className="text-sm font-medium leading-none">
                    <div>Create</div>
                  </div>
                  <div className={`flex items-center justify-center min-h-6 text-xs text-white font-normal leading-none w-6 h-6 rounded-full ${createCount > 0 ? 'bg-black opacity-100' : 'opacity-0'}`}>
                    <div>{createCount}</div>
                  </div>
                </div>}
            </Link>
            
            <Link to="/assets" className={`relative flex items-center justify-center ${isCollapsed ? 'w-11 h-11 mx-auto' : 'w-full h-11'} rounded-[14px] transition-all duration-500 ease-in-out ${location.pathname === '/assets' ? 'bg-zinc-200 text-zinc-700' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              <div className={`flex items-center w-6 h-6 justify-center ${isCollapsed ? '' : 'ml-3'}`}>
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/7e3b6485a6fa35914154834ea2685fc21f7ca3aa?placeholderIfAbsent=true" className="w-6 h-6" alt="Assets icon" />
              </div>
              {!isCollapsed && <div className="flex items-center justify-between flex-1 ml-3 mr-3">
                  <div className="text-zinc-600">Assets</div>
                  <div className="w-6 h-6"></div>
                </div>}
            </Link>
            
            <Link to="/info" className={`relative flex items-center justify-center ${isCollapsed ? 'w-11 h-11 mx-auto' : 'w-full h-11'} rounded-[14px] transition-all duration-500 ease-in-out ${location.pathname === '/info' ? 'bg-zinc-200 text-zinc-700' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              <div className={`flex items-center w-6 h-6 justify-center ${isCollapsed ? '' : 'ml-3'}`}>
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/bb3c437ee56a062342a723a5518cbe000507c64a?placeholderIfAbsent=true" className="w-6 h-6" alt="Info icon" />
              </div>
              {!isCollapsed && <div className="flex items-center justify-between flex-1 ml-3 mr-3">
                  <div className="max-w-[175px] text-sm font-medium leading-none">Info  </div>
                  <div className="w-6 h-6"></div>
                </div>}
            </Link>
            
            
            
            <button onClick={toggleCollapsed} className={`relative flex items-center justify-center ${isCollapsed ? 'w-11 h-11 mx-auto' : 'w-full h-11'} text-sm text-zinc-600 font-medium leading-none rounded-[14px] transition-all duration-500 ease-in-out hover:bg-zinc-100 cursor-pointer`}>
              <div className={`flex items-center w-6 h-6 justify-center ${isCollapsed ? '' : 'ml-3'}`}>
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/a14edfc41aefa73c7fbd58ef1d3eda8a52022eb1?placeholderIfAbsent=true" className="w-6 h-6" alt="Help icon" />
              </div>
              {!isCollapsed && <div className="flex items-center justify-between flex-1 ml-3 mr-3">
                  <div className="text-zinc-600">Help</div>
                  <div className="w-6 h-6"></div>
                </div>}
            </button>
          </nav>
        </div>
        
        <footer className={`flex w-full items-center text-sm text-[#11181C] font-medium leading-5 justify-between mt-[149px] max-md:mt-10 ${isCollapsed ? 'hidden' : ''}`}>
          <div className="self-stretch flex items-center gap-[3px] my-auto">
            
          </div>
        </footer>
      </div>
    </aside>;
};
export default Sidebar;