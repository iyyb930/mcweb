import React from 'react';

interface HeroSectionProps {
  className?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ className = '' }) => {
  return (
    <section className={`flex min-h-48 max-w-full w-full flex-col items-stretch justify-center mt-6 pt-2 px-5 ${className}`}>
      <div className="justify-center shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] bg-[#EAF1F9] flex w-full flex-col overflow-hidden px-5 py-[21px] rounded-[14px] max-md:max-w-full">
        <div className="flex h-[134px]">
          <div className="min-w-60 w-[850px] max-md:max-w-full">
            <div className="z-10 h-[139px] max-md:max-w-full">
              <div className="w-full max-md:max-w-full">
                <div className="text-[rgba(0,111,238,1)] text-[15px] font-medium leading-7">
                  Mascot Brand Kit
                </div>
                <div className="flex h-10 w-full items-center justify-between mt-2 max-md:max-w-full">
                  <div className="self-stretch flex min-w-60 w-full flex-col items-stretch justify-center flex-1 shrink basis-[0%] my-auto max-md:max-w-full">
                    <h1 className="text-black text-xl font-bold leading-[1.4]">
                      Take Your Mascot Everywhere
                    </h1>
                <p className="text-zinc-500 text-sm font-semibold leading-relaxed max-md:max-w-full">
                  Design stunning assets for your mascot—from digital
                  banners and social media posters to physical
                  packaging.
                </p>
                  </div>
                </div>
              </div>
              <div className="flex min-h-[61px] w-[100px] max-w-full mt-[18px]" />
            </div>
          </div>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/014bf518157dba3be492493100e3db459920aaa1?placeholderIfAbsent=true"
            className="aspect-[1.26] object-contain w-[195px] shrink-0"
            alt="Mascot illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
