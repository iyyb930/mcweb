import React from 'react';
import { MascotCard } from './MascotCard';
import { LoadingCard } from './LoadingCard';
import mascot1 from '../assets/mascot-1-panda.png';
import mascot2 from '../assets/mascot-2-koala.png';
import mascot3 from '../assets/mascot-3-green.png';
import mascot4 from '../assets/mascot-4-bear-blue.png';
import mascot5 from '../assets/mascot-5-orange.png';
import mascot6 from '../assets/mascot-6-tv.png';
import mascot7 from '../assets/mascot-7-monster.png';
import mascot8 from '../assets/mascot-8-businessman.png';
import mascot9 from '../assets/mascot-9-goat.png';
import mascot10 from '../assets/mascot-10-polar-bear.png';

interface MascotData {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  isFavorited?: boolean;
}

interface MascotGridProps {
  mascots?: MascotData[];
  onMascotClick?: (mascot: MascotData) => void;
  isGenerating?: boolean;
  generatedMascots?: MascotData[];
  onMascotPick?: (mascot: MascotData) => void;
}

export const MascotGrid: React.FC<MascotGridProps> = ({ 
  mascots = [
    {
      id: '1',
      image: mascot1,
      title: '熊猫王子',
      subtitle: '皇室风格',
      description: '戴着皇冠的可爱熊猫，适合高端品牌和奢侈品公司',
      isFavorited: false
    },
    {
      id: '2',
      image: mascot2,
      title: '考拉宝宝',
      subtitle: '清新可爱',
      description: '纯净白色的考拉角色，橙色装饰，适合儿童品牌',
      isFavorited: false
    },
    {
      id: '3',
      image: mascot3,
      title: '绿叶小伙伴',
      subtitle: '自然环保',
      description: '环保主题的可爱角色，适合生态和环保类企业',
      isFavorited: false
    },
    {
      id: '4',
      image: mascot4,
      title: '蓝衬衫熊',
      subtitle: '职场达人',
      description: '穿着蓝色衬衫的专业熊熊，适合商务和办公场景',
      isFavorited: false
    },
    {
      id: '5',
      image: mascot5,
      title: '橙色小松鼠',
      subtitle: '活力四射',
      description: '充满活力的橙色角色，适合运动和活力品牌',
      isFavorited: false
    },
    {
      id: '6',
      image: mascot6,
      title: '智能电视',
      subtitle: '科技萌宠',
      description: '可爱的电器角色，完美适合科技和智能家居品牌',
      isFavorited: false
    },
    {
      id: '7',
      image: mascot7,
      title: '友善小怪兽',
      subtitle: '个性独特',
      description: '酷炫的小怪兽角色，适合游戏和娱乐行业',
      isFavorited: false
    },
    {
      id: '8',
      image: mascot8,
      title: '商务精英',
      subtitle: '专业形象',
      description: '专业的商务人士角色，适合企业服务和咨询公司',
      isFavorited: false
    },
    {
      id: '9',
      image: mascot9,
      title: '智慧山羊',
      subtitle: '学者风范',
      description: '戴眼镜的可爱山羊，适合教育和知识型企业',
      isFavorited: false
    },
    {
      id: '10',
      image: mascot10,
      title: '北极熊队长',
      subtitle: '领导风范',
      description: '穿着制服的北极熊，适合团队协作和服务行业',
      isFavorited: false
    }
  ],
  onMascotClick,
  isGenerating = false,
  generatedMascots = [],
  onMascotPick
}) => {
  const [mascotStates, setMascotStates] = React.useState<Record<string, boolean>>({});

  // 处理收藏状态切换
  const handleFavoriteToggle = (mascotId: string) => {
    setMascotStates(prev => ({
      ...prev,
      [mascotId]: !prev[mascotId]
    }));
  };

  // 合并生成的吉祥物和默认吉祥物，生成的显示在前面
  const allMascots = [...generatedMascots, ...mascots];
  return (
    <section className="w-full mt-2 bg-white rounded-lg flex-1 overflow-y-auto scrollbar-hide max-h-[calc(100vh-200px)]" aria-label="Mascot gallery">
      <div className="grid grid-cols-3 gap-5 p-4">
        {/* 如果正在生成，显示3个loading卡片在最前面 */}
        {isGenerating && [1, 2, 3].map((index) => (
          <div key={`loading-${index}`} className="w-full">
            <LoadingCard />
          </div>
        ))}
        
        {/* 显示所有吉祥物 */}
        {allMascots.map((mascot) => (
          <div 
            key={mascot.id}
            className="w-full"
          >
            <MascotCard
              image={mascot.image}
              title={mascot.title}
              subtitle={mascot.subtitle}
              description={mascot.description}
              onClick={() => onMascotClick?.(mascot)}
              isFavorited={mascotStates[mascot.id] || mascot.isFavorited || false}
              onFavoriteToggle={() => handleFavoriteToggle(mascot.id)}
              onPick={() => onMascotPick?.(mascot)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
