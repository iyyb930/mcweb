import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import UserMenu from './UserMenu';
import { NotificationCard } from './notifications/NotificationCard';
import { SubscriptionModal } from './SubscriptionModal';
import { Notification } from '@/types/notification';

interface HeaderProps {
  className?: string;
  onSearch?: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  className = '', 
  onSearch
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState([
    'mascot design',
    'cartoon character',
    'logo creation',
    'brand mascot'
  ]);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      message: 'Your model has been trained.',
      timestamp: 'Yesterday',
      isRead: false,
      title: 'Model Training Completed',
      content: 'Your mascot generation model has been successfully trained and is now ready for use. You can now create high-quality mascots with improved accuracy and better results.',
      type: 'System message'
    },
    {
      id: '2',
      message: 'Your model has been trained.',
      timestamp: '2 days ago',
      isRead: false,
      title: 'Salon Art Capital',
      content: 'Held in Paris, it is an eagerly anticipated annual spring event in the art world. Currently, three submission slots are open to the public. Works selected by the organizers will be exhibited at the salon exhibition, and artists will have the opportunity to travel to France for exchanges and enjoy official arrangements for participation in the art salon. Interested creators can find this activity on the "Events" page within the platform and submit their work. We look forward to your participation!',
      type: 'System message'
    },
    {
      id: '3',
      message: 'New deployment is ready for review.',
      timestamp: '3 days ago',
      isRead: true,
      title: 'Deployment Ready',
      content: 'A new version of your mascot has been deployed to the staging environment and is ready for your review. Please check the preview and provide feedback.',
      type: 'System message'
    },
    {
      id: '4',
      message: 'System maintenance scheduled for tonight.',
      timestamp: '1 week ago',
      isRead: true,
      title: 'Maintenance Notice',
      content: 'We will be performing scheduled maintenance tonight from 2:00 AM to 4:00 AM UTC. During this time, some features may be temporarily unavailable.',
      type: 'System message'
    },
    {
      id: '5',
      message: 'Your subscription will expire soon.',
      timestamp: '1 week ago',
      isRead: false,
      title: 'Subscription Expiring',
      content: 'Your current subscription will expire in 3 days. To continue using premium features, please renew your subscription or upgrade to a higher plan.',
      type: 'Account notification'
    },
    {
      id: '6',
      message: 'New feature update available.',
      timestamp: '2 weeks ago',
      isRead: true,
      title: 'Feature Update',
      content: 'We\'ve added new customization options for your mascots, including advanced color palettes and animation capabilities. Check them out in your creation panel.',
      type: 'System message'
    },
    {
      id: '7',
      message: 'Security alert: New login detected.',
      timestamp: '2 weeks ago',
      isRead: true,
      title: 'Security Alert',
      content: 'A new login to your account was detected from a different device or location. If this was not you, please change your password immediately.',
      type: 'Security alert'
    },
    {
      id: '8',
      message: 'Backup completed successfully.',
      timestamp: '3 weeks ago',
      isRead: true,
      title: 'Backup Complete',
      content: 'Your account data has been successfully backed up. All your mascot designs and settings are safely stored.',
      type: 'System message'
    },
    {
      id: '9',
      message: 'Team invitation received.',
      timestamp: '1 month ago',
      isRead: true,
      title: 'Team Invitation',
      content: 'You have been invited to join the "Creative Studio" team. Accept the invitation to collaborate on mascot projects with other team members.',
      type: 'Team notification'
    }
  ]);
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  
  // Hide search box on create page
  const showSearchBox = location.pathname !== '/create';
  
  // Calculate unread notifications count
  const unreadCount = notifications.filter(notification => !notification.isRead).length;

  const suggestions = [
    'mascot generator',
    'character design',
    'logo maker',
    'brand identity',
    'cartoon creator'
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch?.(searchValue);
      // Add to history if not already there
      if (!searchHistory.includes(searchValue.trim())) {
        setSearchHistory(prev => [searchValue.trim(), ...prev.slice(0, 3)]);
      }
      setIsSearchFocused(false);
    }
  };

  const handleSearchClick = (term: string) => {
    setSearchValue(term);
    onSearch?.(term);
    // Add to history if not already there
    if (!searchHistory.includes(term)) {
      setSearchHistory(prev => [term, ...prev.slice(0, 3)]);
    }
    setIsSearchFocused(false);
  };

  const handleClearSearch = () => {
    setSearchValue('');
    setIsSearchFocused(false);
  };

  // Handle scroll detection for shadow
  useEffect(() => {
    const handleScroll = () => {
      // Find the closest scrollable parent
      const scrollableParent = document.querySelector('main[class*="overflow"]');
      if (scrollableParent) {
        setIsScrolled(scrollableParent.scrollTop > 0);
      } else {
        setIsScrolled(window.scrollY > 0);
      }
    };

    // Add scroll listeners to both window and main container
    const scrollableParent = document.querySelector('main[class*="overflow"]');
    
    if (scrollableParent) {
      scrollableParent.addEventListener('scroll', handleScroll);
    }
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      if (scrollableParent) {
        scrollableParent.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-40 bg-white backdrop-blur-sm flex min-h-[68px] w-full items-center gap-4 justify-between flex-wrap px-5 transition-all duration-200 ${isScrolled ? 'border-b border-zinc-200' : ''} ${className}`}>
      {showSearchBox && (
        <div ref={searchRef} className="relative">
          <div className="bg-zinc-100 flex min-w-60 min-h-10 items-center gap-2 text-sm text-zinc-700 font-normal whitespace-nowrap leading-none w-[300px] px-3 py-2.5 rounded-[14px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/329e5f373cca3d2cc64cd52c18665803ea02e75d?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-5 self-stretch shrink-0 my-auto"
              alt="Search icon"
            />
            <div className="min-w-60 overflow-hidden flex-1 shrink basis-[0%] flex items-center">
              <form onSubmit={handleSearchSubmit} className="w-full flex items-center">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search..."
                  className="bg-transparent border-none outline-none text-zinc-700 w-full flex-1"
                />
                {searchValue && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="ml-2 text-zinc-400 hover:text-zinc-600 text-lg leading-none w-4 h-4 flex items-center justify-center"
                  >
                    ×
                  </button>
                )}
              </form>
            </div>
          </div>
          
          {/* Search Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[14px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] z-50 max-h-64 overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb:hover]:bg-gray-400">
              {searchHistory.length > 0 && (
                <div className="p-2">
                  <div className="text-xs text-zinc-500 font-medium mb-2 px-2">Recent searches</div>
                  {searchHistory.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchClick(item)}
                      className="w-full text-left px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg flex items-center gap-2"
                    >
                      <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {item}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="border-t border-zinc-100 p-2">
                <div className="text-xs text-zinc-500 font-medium mb-2 px-2">Suggestions</div>
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearchClick(item)}
                    className="w-full text-left px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      {!showSearchBox && <div className="flex-1" />}
      
      <div className="flex items-center gap-5">
        <button 
          onClick={() => setIsSubscriptionModalOpen(true)} 
          className="bg-[rgba(0,111,238,0)] border flex min-w-20 min-h-8 items-center gap-1 overflow-hidden text-sm text-[rgba(0,111,238,1)] font-normal whitespace-nowrap text-center leading-none justify-center pl-[9px] pr-2 py-1.5 rounded-full border-[rgba(0,111,238,1)] border-solid hover:bg-[rgba(0,111,238,0.05)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#006FEE]"
        >
          <img 
            src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/7066ee9939ba8c52acb962d489dd42e365283ac2?placeholderIfAbsent=true" 
            alt="Upgrade icon" 
            className="aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto" 
          />
          <span className="self-stretch my-auto">Upgrade</span>
        </button>
        
        <div ref={notificationRef} className="flex items-center w-10 relative">
          <button 
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            className="flex min-w-10 w-10 items-center justify-center h-full p-[9px] rounded-full hover:bg-zinc-100 transition-colors relative"
          >
            {/* Using a clean notification bell icon */}
            <svg className="w-[22px] h-[22px] text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                {unreadCount > 99 ? '99+' : unreadCount}
              </div>
            )}
          </button>
          <NotificationCard 
            notifications={notifications}
            onNotificationsChange={setNotifications}
            isOpen={isNotificationOpen}
            onClose={() => setIsNotificationOpen(false)}
          />
        </div>
        <UserMenu>
          <button className="hover:opacity-80 transition-opacity">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/0b71448220737880035256eadd8f5a2b8563010d?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="User menu"
            />
          </button>
        </UserMenu>
      </div>
      
      <SubscriptionModal 
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
      />
    </header>
  );
};

export default Header;
