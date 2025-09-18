import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Sidebar as ChatSidebar } from '@/components/ChatSidebar';
import Header from '@/components/Header';
import { ChatMessage } from '@/components/ChatMessage';
import { ImageGallery } from '@/components/ImageGallery';
import { GeneratedResults } from '@/components/GeneratedResults';

const Chat = () => {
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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  const handleUpgrade = () => {
    console.log('Upgrade clicked');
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

  return (
    <div className="bg-white overflow-hidden min-h-screen scrollbar-hide">
      <div className="flex w-full h-screen max-md:max-w-full scrollbar-hide">
        <Sidebar />
        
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
    </div>
  );
};

export default Chat;
