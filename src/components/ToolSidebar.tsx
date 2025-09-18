import React from 'react';
import { useEditContext, Tool } from '@/contexts/EditContext';

interface ToolItem {
  id: Tool;
  name: string;
  icon: string;
  isActive?: boolean;
}

export const ToolSidebar: React.FC = () => {
  const { activeTool, setActiveTool } = useEditContext();

  const tools: ToolItem[] = [
    {
      id: 'vary',
      name: 'Vary',
      icon: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/cda5b4aebe1fd5d93dce82aa627ed82adee93c89?placeholderIfAbsent=true'
    },
    {
      id: 'erase',
      name: 'Erase',
      icon: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/4d0068f28529dde97e6e413b04fb7755b796efb7?placeholderIfAbsent=true'
    },
    {
      id: 'restore',
      name: 'Restore',
      icon: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/dec531d82630dbd1cfaca44a13382a310b7855e3?placeholderIfAbsent=true'
    }
  ];

  const handleToolSelect = (toolId: Tool) => {
    setActiveTool(toolId);
  };

  return (
    <aside className="items-center bg-zinc-100 flex flex-col text-xs text-zinc-600 font-medium whitespace-nowrap text-center leading-loose w-[86px] p-2 rounded-[14px] h-fit">
      {tools.map((tool, index) => (
        <button
          key={tool.id}
          onClick={() => handleToolSelect(tool.id)}
          className={`flex min-h-[70px] w-[70px] flex-col items-center justify-center h-[70px] rounded-xl border-none cursor-pointer transition-colors ${
            index > 0 ? 'mt-3' : ''
          } ${
            activeTool === tool.id 
              ? 'bg-zinc-200' 
              : 'bg-[rgba(228,228,231,0)] hover:bg-zinc-200'
          }`}
        >
          <div className="flex min-h-[49px] w-full flex-col items-stretch justify-between">
            <img
              src={tool.icon}
              alt={tool.name}
              className="aspect-[1] object-contain w-6 self-center"
            />
            <div className="text-zinc-600 mt-[5px]">
              {tool.name}
            </div>
          </div>
        </button>
      ))}
    </aside>
  );
};
