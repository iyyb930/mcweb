import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CommunitySection from '@/components/CommunitySection';

const Index: React.FC = () => {
  return (
    <div className="bg-white overflow-hidden">
      <div className="flex min-h-screen w-full max-md:max-w-full">
        <Sidebar />
        
        <main className="flex-1 h-screen bg-white overflow-x-auto">
          <div className="max-w-7xl mx-auto px-5">
            <Header />
            <HeroSection />
            <CommunitySection />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
