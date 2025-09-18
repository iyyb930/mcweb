import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import FilterBar from '@/components/FilterBar';
import AssetGrid from '@/components/AssetGrid';

const Assets: React.FC = () => {
  const [selectedCount, setSelectedCount] = React.useState(0);

  const handleBatchAction = (action: string) => {
    console.log('Batch action:', action);
  };

  return (
    <div className="bg-white overflow-hidden">
      <div className="flex min-h-screen w-full max-md:max-w-full">
        <Sidebar />
        
        <main className="flex-1 h-screen bg-white overflow-x-auto">
          <div className="max-w-7xl mx-auto px-5">
            <Header />
            <div className="flex w-full items-center gap-[589.44px] relative px-5 py-0 max-md:w-full max-md:gap-4 max-md:px-5 max-md:py-0 max-sm:px-5 max-sm:py-0 mt-6">
              <div className="flex flex-col items-start relative">
                <div className="flex flex-col items-start self-stretch relative pr-10">
                  <h1 className="text-zinc-900 text-3xl font-bold leading-9 relative max-sm:text-2xl max-sm:leading-[30px]">
                    Assets
                  </h1>
                </div>
              </div>
            </div>
            <div className="flex items-start content-start gap-8 self-stretch flex-wrap relative px-5 py-0 max-md:px-5 max-md:py-0 max-sm:px-5 max-sm:py-0 mt-6">
              <FilterBar selectedCount={selectedCount} onBatchAction={handleBatchAction} />
            </div>
            <AssetGrid onSelectionChange={setSelectedCount} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Assets;