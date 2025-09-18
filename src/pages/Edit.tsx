import React from 'react';
import { EditHeader } from '@/components/EditHeader';
import { ToolSidebar } from '@/components/ToolSidebar';
import { MainCanvas } from '@/components/MainCanvas';
import { HistorySidebar } from '@/components/HistorySidebar';
import { PromptInput } from '@/components/PromptInput';
import { EditProvider } from '@/contexts/EditContext';

const Edit = () => {
  return (
    <EditProvider>
      <div className="bg-white h-screen flex flex-col overflow-hidden">
        <div className="flex w-full h-full max-md:max-w-full overflow-hidden">
          <div className="min-w-60 w-full h-full pt-2 px-5 max-md:max-w-full flex flex-col overflow-hidden">
            <div className="flex-shrink-0">
              <EditHeader />
            </div>
            
            <div className="flex flex-1 w-full gap-2 flex-wrap mt-6 max-md:max-w-full overflow-hidden">
              <ToolSidebar />
              
              <MainCanvas />
              
              <HistorySidebar />
            </div>
            
            <div className="flex-shrink-0">
              <PromptInput />
            </div>
          </div>
        </div>
      </div>
    </EditProvider>
  );
};

export default Edit;
