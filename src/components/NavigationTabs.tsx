import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  isActive?: boolean;
}

interface NavigationTabsProps {
  className?: string;
}

const NavigationTabs: React.FC<NavigationTabsProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('recommend');

  const tabs: Tab[] = [
    { id: 'recommend', label: 'Recommend' },
    { id: 'poster', label: 'Poster' },
    { id: 'emoji', label: 'Emoji' },
    { id: 'posture', label: 'Posture' },
    { id: 'stylings', label: 'Stylings' },
    { id: 'store-design', label: 'Store Design' },
    { id: 'likes', label: 'Likes' },
  ];

  return (
    <nav className={`flex min-w-60 min-h-[49px] overflow-hidden text-sm text-zinc-500 text-center w-[811px] max-w-[1200px] my-auto pr-8 pb-px max-md:max-w-full ${className}`}>
      <div className="flex min-w-60 max-md:max-w-full">
        <div className="flex min-w-60 items-center gap-6 overflow-hidden flex-wrap max-md:max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`self-stretch relative flex min-h-8 items-start gap-3 justify-center my-auto pl-3 pr-[11px] py-1 rounded-full transition-colors ${
                activeTab === tab.id
                  ? 'text-sm text-zinc-900'
                  : 'text-sm text-zinc-500 hover:text-zinc-700'
              }`}
            >
              {activeTab === tab.id && (
                <div className="absolute z-0 flex shrink-0 h-8 w-full bg-zinc-200 rounded-full inset-0" />
              )}
              <div className="z-0 flex flex-col items-center my-auto">
                <div className={activeTab === tab.id ? 'text-zinc-900' : 'text-zinc-500'}>
                  {tab.label}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavigationTabs;
