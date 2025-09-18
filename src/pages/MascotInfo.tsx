import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { InfoImagePlaceholder } from '@/components/InfoImagePlaceholder';
import { MascotInfoForm } from '@/components/MascotInfoForm';

const MascotInfo = () => {
  return (
    <div className="bg-white overflow-hidden">
      <div className="flex min-h-screen w-full max-md:max-w-full">
        <Sidebar />
        
        <main className="flex-1 h-screen bg-white overflow-x-auto">
          <div className="max-w-7xl mx-auto px-5">
            <Header />
            
            <div className="flex items-center gap-4 py-6 px-5">
              <h1 className="text-zinc-900 text-3xl font-bold leading-9">
                Mascot Info
              </h1>
            </div>
            
            <section className="flex items-start gap-8 pb-8 px-5">
              <InfoImagePlaceholder />
              <MascotInfoForm />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MascotInfo;
