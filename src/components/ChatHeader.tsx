import React, { useState } from 'react';
interface HeaderProps {
  onSearch?: (query: string) => void;
  onUpgrade?: () => void;
}
export const Header: React.FC<HeaderProps> = ({
  onSearch,
  onUpgrade
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };
  return <header className="flex min-h-12 w-full max-w-[1200px] items-stretch gap-[40px_100px] justify-between flex-wrap pl-[54px] pr-3 max-md:max-w-full max-md:pl-5">
      <form onSubmit={handleSearchSubmit} className="flex-1 max-w-[300px]">
        
      </form>
      
      <nav className="flex items-center gap-5 h-full">
        <button onClick={onUpgrade} className="bg-[rgba(0,111,238,0)] border self-stretch flex min-w-20 min-h-8 items-center gap-1 overflow-hidden text-sm text-[rgba(0,111,238,1)] font-normal whitespace-nowrap text-center leading-none justify-center my-auto pl-[9px] pr-2 py-1.5 rounded-full border-[rgba(0,111,238,1)] border-solid hover:bg-[rgba(0,111,238,0.05)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#006FEE]">
          <img src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/7066ee9939ba8c52acb962d489dd42e365283ac2?placeholderIfAbsent=true" alt="Upgrade icon" className="aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto" />
          <span className="self-stretch my-auto">Upgrade</span>
        </button>
        
        <button className="self-stretch flex items-stretch w-10 my-auto">
          <div className="flex min-w-10 w-10 items-center justify-center h-full p-[9px] rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
            <img src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/065e5a7908eec31b9b55cfe536abd9a7b664890e?placeholderIfAbsent=true" alt="Notifications" className="aspect-[1] object-contain w-[22px] self-stretch min-h-[22px] my-auto" />
          </div>
        </button>
        
        <button className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full">
          <img src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/0b71448220737880035256eadd8f5a2b8563010d?placeholderIfAbsent=true" alt="User profile" className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto" />
        </button>
      </nav>
    </header>;
};