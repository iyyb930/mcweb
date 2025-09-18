import React, { useState } from 'react';

interface FormData {
  brandName: string;
  industry: string;
  website: string;
  country: string;
  logo: File | null;
}

export const MascotInfoForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    brandName: '',
    industry: '',
    website: '',
    country: '',
    logo: null
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      logo: file
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="flex w-[439px] flex-col items-start gap-4 shrink-0 relative p-2 max-md:w-full">
      <form onSubmit={handleSubmit} className="flex flex-col items-start gap-4 self-stretch relative">
        <div className="flex items-center gap-4 self-stretch relative">
          <div className="flex flex-col items-start gap-4 flex-[1_0_0] relative">
            <div className="flex w-[100px] h-[100px] flex-col justify-between items-center aspect-[1/1] relative px-1 py-4">
              <label htmlFor="logo-upload" className="flex w-[100px] h-[100px] justify-center items-center gap-2 relative border border-zinc-400 rounded-[14px] border-dashed cursor-pointer hover:bg-zinc-50 transition-colors">
                <div className="flex w-[65px] h-14 flex-col justify-between items-center shrink-0 relative">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002L2 15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195" stroke="#71717A" stroke-width="1.5" stroke-linecap="round"></path>
                        <path d="M12 15L12 2M12 2L15 5.5M12 2L9 5.5" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                      </svg>`
                    }}
                  />
                  <div className="flex h-[25px] flex-col justify-center shrink-0 self-stretch text-zinc-500 text-center text-xs font-normal leading-[18px] relative">
                    <div className="font-normal text-xs text-zinc-500">Upload Logo</div>
                  </div>
                </div>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  aria-label="Upload company logo"
                />
              </label>
            </div>
          </div>
          
          <div className="flex w-[296px] items-start gap-4 relative">
            <div className="flex items-start gap-2 flex-[1_0_0] relative">
              <div className="flex flex-col items-start gap-2 flex-[1_0_0] relative">
                <div className="flex flex-col items-start gap-1 relative">
                  <label htmlFor="brand-name" className="text-zinc-700 text-sm font-medium leading-5 relative">
                    <div className="font-normal text-sm text-zinc-700">Brand/Company Name</div>
                  </label>
                </div>
                <input
                  id="brand-name"
                  type="text"
                  value={formData.brandName}
                  onChange={(e) => handleInputChange('brandName', e.target.value)}
                  placeholder="e.g. Founder"
                  className="flex h-10 justify-between items-center self-stretch shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] relative bg-zinc-100 px-3 py-[18px] rounded-xl border-0 outline-none focus:ring-2 focus:ring-zinc-300 transition-all"
                  aria-label="Enter your brand or company name"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-start gap-4 self-stretch relative">
          <div className="flex items-start gap-2 flex-[1_0_0] relative">
            <div className="flex flex-col items-start gap-2 flex-[1_0_0] relative">
              <div className="flex flex-col items-start gap-1 relative">
                <label htmlFor="industry" className="text-zinc-700 text-sm font-medium leading-5 relative">
                  <div className="font-normal text-sm text-zinc-700">Your industry (e.g. restaurant, consulting, beauty)</div>
                </label>
              </div>
              <input
                id="industry"
                type="text"
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                placeholder="e.g. restaurant, consulting, beauty, photography, fitness"
                className="flex h-10 justify-between items-center self-stretch shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] relative bg-zinc-100 px-3 py-[18px] rounded-xl border-0 outline-none focus:ring-2 focus:ring-zinc-300 transition-all"
                aria-label="Enter your industry type"
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-start gap-4 self-stretch relative">
          <div className="flex items-start gap-2 flex-[1_0_0] relative">
            <div className="flex flex-col items-start gap-2 flex-[1_0_0] relative">
              <div className="flex flex-col items-start gap-1 relative">
                <label htmlFor="website" className="text-zinc-700 text-sm font-medium leading-5 relative">
                  <div className="font-normal text-sm text-zinc-700">Website</div>
                </label>
              </div>
              <input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="e.g. www.mascotcraft.com"
                className="flex h-10 justify-between items-center self-stretch shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] relative bg-zinc-100 px-3 py-[18px] rounded-xl border-0 outline-none focus:ring-2 focus:ring-zinc-300 transition-all"
                aria-label="Enter your website URL"
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-start gap-4 self-stretch relative">
          <div className="flex flex-col items-start gap-2 flex-[1_0_0] relative">
            <div className="flex flex-col items-start gap-1 relative">
              <label htmlFor="country" className="text-zinc-700 text-sm font-medium leading-5 relative">
                <div className="font-normal text-sm text-zinc-700">Country</div>
              </label>
            </div>
            <div className="relative w-full">
              <select
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="flex h-10 justify-between items-center self-stretch shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] relative bg-zinc-100 px-3 py-[18px] rounded-xl border-0 outline-none focus:ring-2 focus:ring-zinc-300 transition-all w-full appearance-none"
                aria-label="Select your country"
              >
                <option value="">Select country</option>
                <option value="us">United States</option>
                <option value="ca">Canada</option>
                <option value="uk">United Kingdom</option>
                <option value="au">Australia</option>
                <option value="de">Germany</option>
                <option value="fr">France</option>
                <option value="jp">Japan</option>
                <option value="other">Other</option>
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 6L8 10L12 6" stroke="#71717A" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
};
