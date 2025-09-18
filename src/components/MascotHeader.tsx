import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex h-12 max-w-[1200px] justify-between items-center shrink-0 self-stretch relative pl-[54px] pr-3 py-0 max-sm:flex-col max-sm:gap-3 max-sm:h-auto max-sm:px-3 max-sm:py-0">
      <div className="flex w-[300px] h-10 items-center gap-2 relative bg-zinc-100 px-3 py-2.5 rounded-[14px] max-sm:w-full">
        <div className="flex flex-col items-start flex-[1_0_0] relative pr-[135px]">
          <div className="max-w-[175px] text-zinc-700 text-sm font-normal leading-5 relative">
            <div className="font-normal text-sm text-zinc-700">Search...</div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-5 self-stretch relative max-sm:w-full max-sm:justify-between">
        <div className="flex items-start relative">
          <div className="flex w-10 min-w-10 justify-center items-center self-stretch relative p-[9px] rounded-full">
            <div className="flex h-[22px] items-start relative">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.1876 8.901V8.25475C17.1876 4.70816 14.4156 1.8335 11.0001 1.8335C7.58456 1.8335 4.81256 4.70816 4.81256 8.25475V8.901C4.81366 9.67242 4.59351 10.428 4.17822 11.0781L3.16256 12.6593C2.23581 14.1031 2.94347 16.0657 4.55589 16.5222C8.76899 17.7165 13.2311 17.7165 17.4442 16.5222C19.0566 16.0657 19.7643 14.1031 18.8376 12.6602L17.8219 11.079C17.4063 10.429 17.1858 9.67343 17.1866 8.90191L17.1876 8.901Z" stroke="#71717A" stroke-width="1.375"></path>
                    <path d="M6.875 17.417C7.47542 19.0193 9.09517 20.167 11 20.167C12.9048 20.167 14.5246 19.0193 15.125 17.417" stroke="#71717A" stroke-width="1.375" stroke-linecap="round"></path>
                  </svg>`
                }}
              />
              <div className="flex w-5 h-5 min-w-5 min-h-5 justify-center items-center content-center flex-wrap relative right-[-8.91px] top-[-8.91px] bg-[#F31260] pl-[5.684px] pr-[5.316px] py-0 rounded-full">
                <div className="text-white text-center text-sm font-normal leading-5 relative">
                  <div className="font-normal text-sm text-white">5</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div
          dangerouslySetInnerHTML={{
            __html: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 7L4 7" stroke="#7D7D7A" stroke-width="2" stroke-linecap="round"></path>
              <path d="M20 12L4 12" stroke="#7D7D7A" stroke-width="2" stroke-linecap="round"></path>
              <path d="M20 17L4 17" stroke="#7D7D7A" stroke-width="2" stroke-linecap="round"></path>
            </svg>`
          }}
        />
      </div>
    </header>
  );
};
