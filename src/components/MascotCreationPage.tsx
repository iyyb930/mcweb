import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from './MascotCreationHeader';
import { MascotOptionCard } from './MascotOptionCard';
import { toast } from 'sonner';

export const MascotCreationPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // 问卷进度：第1步
  const progressPercentage = 25;

  const handleUploadMascot = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        toast.success(`Selected file: ${file.name}`);
        // Here you would typically handle the file upload
        console.log('File selected:', file);
      } else {
        toast.error('Please select an image file');
      }
    }
  };

  const handleNewBrandMascot = () => {
    navigate('/organization-type');
  };

  const handleNewFamilyMatch = () => {
    toast.info('Redirecting to family match creation...');
    // Here you would typically navigate to the family match creation flow
    console.log('Creating new family match');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header progress={progressPercentage} />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-16">
          <h1 className="text-4xl font-bold text-black mb-4">
            Let's create your mascot
          </h1>
          <p className="text-gray-600 text-lg">
            We'll use it to generate your Mascot Assets
          </p>
        </div>
        
        {/* Option Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <MascotOptionCard
            title="I already have a Mascot"
            description="If you already have a mascot and wish to generate design assets for this mascot, please select this option."
            primaryButton={{
              text: "Upload Mascot",
              onClick: handleUploadMascot
            }}
          />
          <MascotOptionCard
            title="Make a Mascot"
            description="No mascot? Use MascotCraft's AI-driven design platform to get a mascot and build your beloved brand."
            primaryButton={{
              text: "New Brand Mascot",
              onClick: handleNewBrandMascot
            }}
            secondaryButton={{
              text: "New Family Match",
              onClick: handleNewFamilyMatch,
              variant: "secondary"
            }}
          />
        </div>
      </main>
        
      {/* Hidden file input for upload functionality */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload mascot image"
      />
    </div>
  );
};
