import React, { useState } from 'react';

interface TabNavigationProps {
  onTabChange?: (tab: 'saved' | 'all') => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({ onTabChange }) => {
  const [activeTab, setActiveTab] = useState<'saved' | 'all'>('saved');

  const handleTabClick = (tab: 'saved' | 'all') => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  return (
    <div className="self-stretch flex min-w-60 gap-2 bg-zinc-100 my-auto p-1 rounded-xl" role="tablist" aria-label="Mascot categories">
      <button
        className={`justify-center items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex px-3 py-1 rounded-lg ${
          activeTab === 'saved' ? 'text-black bg-white' : 'text-zinc-500'
        }`}
        onClick={() => handleTabClick('saved')}
        role="tab"
        aria-selected={activeTab === 'saved'}
        aria-controls="saved-mascots-panel"
      >
        <span className="self-stretch my-auto">
          Saved Mascots
        </span>
      </button>
      <button
        className={`justify-center items-center shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex px-3 py-1 rounded-xl ${
          activeTab === 'all' ? 'text-black bg-white' : 'text-zinc-500'
        }`}
        onClick={() => handleTabClick('all')}
        role="tab"
        aria-selected={activeTab === 'all'}
        aria-controls="all-generation-panel"
      >
        <span className="self-stretch my-auto">
          All my generation
        </span>
      </button>
    </div>
  );
};
