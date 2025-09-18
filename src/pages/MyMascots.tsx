import React, { useState } from 'react';
import { MascotManagementHeader } from '@/components/MascotManagementHeader';
import { TabNavigation } from '@/components/TabNavigation';
import { NewMascotButton } from '@/components/NewMascotButton';
import { MascotGrid } from '@/components/MascotGrid';

const MyMascots = () => {
  const [activeTab, setActiveTab] = useState<'saved' | 'all'>('saved');

  const handleTabChange = (tab: 'saved' | 'all') => {
    setActiveTab(tab);
    console.log(`Switched to ${tab} tab`);
  };

  const handleNewMascot = () => {
    console.log('Creating new mascot...');
    // Here you would typically navigate to a creation page or open a modal
  };

  return (
    <div className="bg-white overflow-hidden">
      <div className="flex min-h-screen w-full flex-col items-center max-md:max-w-full">
        <MascotManagementHeader />
        
        <main className="w-[900px] max-w-full mt-[21px] pb-9 px-0.5">
          <div className="text-sm leading-none max-md:max-w-full">
            <div className="w-full font-normal text-center max-md:max-w-full">
              <div className="flex w-full items-center gap-[40px_100px] justify-between flex-wrap pb-[9px] max-md:max-w-full">
                <TabNavigation onTabChange={handleTabChange} />
                <NewMascotButton onClick={handleNewMascot} />
              </div>
            </div>
            
            <section className="flex w-[646px] max-w-full flex-col items-stretch text-zinc-500 font-medium justify-center mt-2 px-8 py-0.5 max-md:pl-5">
              <p className="max-md:max-w-full">
                Unpurchased mascots will be automatically open-sourced for
                community use after 30 days.
              </p>
            </section>
          </div>
          
          <div 
            role="tabpanel" 
            id={activeTab === 'saved' ? 'saved-mascots-panel' : 'all-generation-panel'}
            aria-labelledby={activeTab === 'saved' ? 'saved-tab' : 'all-tab'}
          >
            <MascotGrid />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyMascots;
