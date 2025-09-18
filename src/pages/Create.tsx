import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import { Sidebar as ChatSidebar } from '@/components/ChatSidebar';
import Header from '@/components/Header';
import { ChatMessage } from '@/components/ChatMessage';
import { ImageGallery } from '@/components/ImageGallery';
import { GeneratedResults } from '@/components/GeneratedResults';
import { MascotPurchaseModal } from '@/components/MascotPurchaseModal';
import { MascotFlyAnimation } from '@/components/MascotFlyAnimation';

const Create: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [showFlyAnimation, setShowFlyAnimation] = useState(false);
  const [newMascotData, setNewMascotData] = useState<{image: string; title: string} | null>(null);
  const [selectedMascotId, setSelectedMascotId] = useState<number | null>(null);
  
  // Chat related state
  const [searchQuery, setSearchQuery] = useState('');
  const [messages] = useState([
    {
      id: '1',
      message: "What are 5 creative things I could do with my kids' art? I don't want to throw them away, but it's also so much clutter.",
      timestamp: '12-06 20:02'
    },
    {
      id: '2',
      message: 'Create Image',
      timestamp: '12-06 20:02'
    }
  ]);

  useEffect(() => {
    const isNewMascot = searchParams.get('newMascot') === 'true';
    const mascotImage = searchParams.get('mascotImage');
    const mascotTitle = searchParams.get('mascotTitle');

    console.log('🔍 Create page - URL params:', { isNewMascot, mascotImage, mascotTitle });

    if (isNewMascot && mascotImage && mascotTitle) {
      console.log('✅ Setting mascot data and showing modal');
      setNewMascotData({ image: mascotImage, title: mascotTitle });
      setShowModal(true);
    } else {
      console.log('❌ Conditions not met:', { isNewMascot, hasImage: !!mascotImage, hasTitle: !!mascotTitle });
    }
  }, [searchParams]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  const handleMessageAction = (messageId: string, action: string) => {
    console.log(`${action} clicked for message:`, messageId);
  };

  const handleCopy = (messageId: string) => {
    console.log('Copy prompt for message:', messageId);
  };

  const handleReuseSettings = (messageId: string) => {
    console.log('Reuse settings for message:', messageId);
  };

  const handleRegenerate = (messageId: string) => {
    console.log('Regenerate for message:', messageId);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setNewMascotData(null);
    // Clear URL params
    setSearchParams({});
  };

  const handleBeginCreate = (mascotData: {image: string; title: string}) => {
    setShowModal(false);
    setShowFlyAnimation(true);
    setNewMascotData(mascotData);
  };

  const handleFlyAnimationComplete = () => {
    setShowFlyAnimation(false);
    if (newMascotData) {
      // Generate a new ID for the mascot
      const newId = Date.now();
      setSelectedMascotId(newId);
    }
    // Clear URL params
    setSearchParams({});
  };

  return (
    <div className="bg-white overflow-hidden min-h-screen scrollbar-hide">
      <div className="flex w-full h-screen max-md:max-w-full scrollbar-hide">
        <Sidebar 
          newMascotData={newMascotData}
          selectedMascotId={selectedMascotId}
          onMascotAdded={() => setNewMascotData(null)}
        />
        
        <div className="flex flex-1 h-screen overflow-hidden">
          {/* Left side - Chat Sidebar Panel */}
          <div className="w-[300px] bg-zinc-100 h-full flex-shrink-0 min-w-[250px]">
            <ChatSidebar />
          </div>
          
          {/* Right side - Chat Content */}
          <main className="flex-1 bg-white overflow-y-auto scrollbar-hide">
            <div className="max-w-7xl mx-auto px-5">
              <Header onSearch={handleSearch} />
              
              <section className="w-full space-y-4">
                {messages.map((message, index) => (
                  <div key={message.id}>
                    <ChatMessage
                      message={message.message}
                      timestamp={message.timestamp}
                      onCopy={() => handleCopy(message.id)}
                      onReuseSettings={() => handleReuseSettings(message.id)}
                      onRegenerate={() => handleRegenerate(message.id)}
                    />
                    
                    {index === 0 && (
                      <ImageGallery
                        isLoading={true}
                        queuePosition="12/43"
                      />
                    )}
                    
                    {index === 1 && <GeneratedResults />}
                  </div>
                ))}
              </section>
            </div>
          </main>
        </div>
      </div>

      {/* Modals and Animations */}
      {newMascotData && (
        <MascotPurchaseModal
          isOpen={showModal}
          mascotImage={newMascotData.image}
          mascotTitle={newMascotData.title}
          onClose={handleModalClose}
          onBeginCreate={handleBeginCreate}
        />
      )}

      {newMascotData && (
        <MascotFlyAnimation
          mascotImage={newMascotData.image}
          mascotTitle={newMascotData.title}
          isPlaying={showFlyAnimation}
          onComplete={handleFlyAnimationComplete}
        />
      )}
    </div>
  );
};

export default Create;