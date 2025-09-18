import React from 'react';

interface ContextMenuProps {
  isVisible: boolean;
  onClose: () => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ isVisible, onClose }) => {
  const menuItems = [
    { id: 'download', label: 'Download' },
    { id: 'prompt', label: 'Use prompt' },
    { id: 'like', label: 'Like' },
    { id: 'selected', label: 'Selected' },
    { id: 'delete', label: 'Delete' }
  ];

  const handleItemClick = (itemId: string) => {
    console.log(`Action: ${itemId}`);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="flex w-[183px] max-h-64 flex-col justify-center items-start gap-0.5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] relative bg-white p-2 rounded-[14px] max-sm:w-full max-sm:max-w-[300px]">
      {menuItems.map((item) => (
        <button
          key={item.id}
          className="flex w-80 min-w-80 items-center relative px-2 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors max-sm:w-full max-sm:min-w-[auto]"
          onClick={() => handleItemClick(item.id)}
        >
          <div className="w-[155px] shrink-0 text-[#11181C] text-sm font-normal leading-5 relative text-left">
            {item.label}
          </div>
        </button>
      ))}
    </div>
  );
};

export default ContextMenu;
