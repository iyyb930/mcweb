import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex w-[158px] h-[17px] justify-center items-end gap-1 relative">
      <div className="w-7 h-6 shrink-0 relative">
        <div className="w-7 h-[22px] shrink-0 absolute left-0 top-0.5">
          <div className="w-7 h-[22px] shrink-0 fill-zinc-800 absolute left-0 top-0">
            <div className="w-7 h-[22px] fill-black absolute left-0 top-0" />
          </div>
          <div
            className="absolute left-[5px] top-[13px]"
            dangerouslySetInnerHTML={{
              __html: `<svg width="4" height="5" viewBox="0 0 4 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="2.0155" cy="2.3953" rx="1.64636" ry="1.76395" fill="#27272A"></ellipse>
              </svg>`
            }}
          />
          <div
            className="absolute left-[16px] top-[10px] w-[3px] h-[4px] rounded-[3.528px] bg-zinc-800"
            dangerouslySetInnerHTML={{
              __html: `<svg width="4" height="5" viewBox="0 0 4 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="1.97253" cy="2.3953" rx="1.64636" ry="1.76395" fill="#27272A"></ellipse>
              </svg>`
            }}
          />
        </div>
      </div>
      <div className="flex w-28 h-[17px] flex-col justify-end items-center shrink-0 relative px-0 py-[3px]">
        <div className="flex w-[133px] h-[13px] flex-col justify-center shrink-0 text-black text-center text-lg font-bold leading-[60px] relative">
          <div className="font-bold text-lg text-black">MascotCraft</div>
        </div>
      </div>
    </div>
  );
};
