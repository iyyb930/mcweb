import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/MascotCreationHeader';
import { MascotSelector } from '@/components/MascotSelector';
import { PromptInput } from '@/components/PromptInput';
import { MascotGrid } from '@/components/MascotGrid';
import { MascotProcessingLoading } from '@/components/MascotProcessingLoading';
import { MascotCreationSuccess } from '@/components/MascotCreationSuccess';

interface MascotData {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  featured?: boolean;
}

const GenerationResults = () => {
  const navigate = useNavigate();
  // Progress: This is step 10 out of total steps
  const currentStep = 10;
  const totalSteps = 10;
  const progressPercentage = currentStep / totalSteps * 100;

  const [selectedAvatar, setSelectedAvatar] = useState<string>(
    "https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/549f73a0d5fb622b0e3c76bd01e4b8b0d91203c8?placeholderIfAbsent=true"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMascots, setGeneratedMascots] = useState<MascotData[]>([]);
  const [processingState, setProcessingState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [selectedMascotForProcessing, setSelectedMascotForProcessing] = useState<MascotData | null>(null);

  const handlePromptSubmit = (prompt: string) => {
    if (isGenerating) return;
    
    console.log('Generating mascot with prompt:', prompt);
    setIsGenerating(true);
    
    // 模拟5秒生成过程
    setTimeout(() => {
      setIsGenerating(false);
      // 模拟生成的3个新吉祥物
      const newMascots: MascotData[] = [
        {
          id: `generated-${Date.now()}-1`,
          image: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bd80615e552afdb17e65407babca9750bdd66fe2',
          title: '新生成 1',
          subtitle: '基于提示词',
          description: prompt
        },
        {
          id: `generated-${Date.now()}-2`,
          image: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bc14e17b97623ddf23a4e428eaafc66048dbd8fc',
          title: '新生成 2',
          subtitle: '基于提示词',
          description: prompt
        },
        {
          id: `generated-${Date.now()}-3`,
          image: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/549f73a0d5fb622b0e3c76bd01e4b8b0d91203c8',
          title: '新生成 3',
          subtitle: '基于提示词',
          description: prompt
        }
      ];
      setGeneratedMascots(prev => [...newMascots, ...prev]);
      console.log('Generation completed');
    }, 5000);
  };

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
    console.log('Avatar selected:', avatar);
  };

  const handleMascotClick = (mascot: MascotData) => {
    console.log('Mascot clicked:', mascot);
    // Here you would typically navigate to a detail view or perform some action
  };

  const handleMascotPick = (mascot: MascotData) => {
    console.log('Mascot picked for processing:', mascot);
    setSelectedMascotForProcessing(mascot);
    setProcessingState('processing');
    
    // 模拟5秒抠图处理过程
    setTimeout(() => {
      setProcessingState('success');
      console.log('Processing completed');
    }, 5000);
  };

  // 如果正在处理抠图，显示loading状态
  if (processingState === 'processing') {
    return <MascotProcessingLoading />;
  }

  // 如果处理完成，显示成功页面
  if (processingState === 'success' && selectedMascotForProcessing) {
    return (
      <MascotCreationSuccess
        mascotImage={selectedMascotForProcessing.image}
        mascotTitle={selectedMascotForProcessing.title}
        onBuyIt={() => {
          // Navigate to create page with mascot data
          const searchParams = new URLSearchParams({
            newMascot: 'true',
            mascotImage: selectedMascotForProcessing.image,
            mascotTitle: selectedMascotForProcessing.title
          });
          navigate(`/create?${searchParams.toString()}`);
        }}
        onCreateAssets={() => {
          console.log('Create Assets clicked');
          // 这里可以导航到资产创建页面
        }}
      />
    );
  }

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <Header progress={progressPercentage} />
      
      <main className="flex-1 flex w-full flex-col items-center overflow-hidden max-md:max-w-full">
        <div className="w-full max-w-sm mx-auto px-4 mt-8 md:max-w-[906px] md:px-0 flex flex-col flex-1">
          {/* Input Section */}
          <section className="flex w-full items-center gap-3 mb-6" aria-label="Mascot creation interface">
            <MascotSelector 
              selectedAvatar={selectedAvatar}
              onAvatarSelect={handleAvatarSelect}
            />
            <PromptInput 
              onSubmit={handlePromptSubmit}
              placeholder="Describe the content you want to add, delete, or change..."
              isLoading={isGenerating}
              disabled={isGenerating}
            />
          </section>

          {/* Mascot Grid */}
          <MascotGrid 
            onMascotClick={handleMascotClick} 
            isGenerating={isGenerating}
            generatedMascots={generatedMascots}
            onMascotPick={handleMascotPick}
          />
        </div>
      </main>
    </div>
  );
};

export default GenerationResults;
