import React from 'react';

export const InfoImagePlaceholder: React.FC = () => {
  return (
    <section className="h-[356px] w-[439px] max-w-full mt-2">
      <div className="flex w-full flex-col gap-4">
        {/* Two equal width placeholder images - vertically stacked */}
        <div className="w-full h-[170px] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-sm">Image Placeholder 1</div>
          </div>
        </div>
        <div className="w-full h-[170px] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-sm">Image Placeholder 2</div>
          </div>
        </div>
      </div>
    </section>
  );
};