import React from 'react';

interface GeneratedResultsProps {
  results?: Array<{
    id: string;
    src: string;
    alt?: string;
  }>;
}

export const GeneratedResults: React.FC<GeneratedResultsProps> = ({
  results = []
}) => {
  const defaultResults = [
    {
      id: 'result1',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bd80615e552afdb17e65407babca9750bdd66fe2?placeholderIfAbsent=true',
      alt: 'Generated result 1'
    },
    {
      id: 'result2',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/bc14e17b97623ddf23a4e428eaafc66048dbd8fc?placeholderIfAbsent=true',
      alt: 'Generated result 2'
    }
  ];

  const displayResults = results.length > 0 ? results : defaultResults;

  return (
    <section className="w-full mt-2">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {displayResults.map((result) => (
          <div key={result.id} className="break-inside-avoid mb-4">
            <button
              className="hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg w-full"
              onClick={() => console.log('Result clicked:', result.id)}
            >
              <img
                src={result.src}
                alt={result.alt}
                className="w-full h-auto object-cover shadow-[0_0_15px_0_rgba(0,0,0,0.03),0_2px_30px_0_rgba(0,0,0,0.08),0_0_1px_0_rgba(0,0,0,0.30)] rounded-lg"
              />
            </button>
          </div>
        ))}
        
        <div className="break-inside-avoid mb-4">
          <div className="shadow-[0_0_15px_0_rgba(0,0,0,0.03),0_2px_30px_0_rgba(0,0,0,0.08),0_0_1px_0_rgba(0,0,0,0.30)] overflow-hidden bg-white rounded-xl w-full">
            <div className="flex flex-col relative min-h-[200px] px-[34px] py-4">
              <img
                src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/39347e1e5e76a8c2c8e5b99956533b41f9de3641?placeholderIfAbsent=true"
                alt="Background pattern"
                className="absolute h-full w-full object-cover inset-0"
              />
              <img
                src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/e8ad99b6c92c3887ad7a0d578e6663436cf8022b?placeholderIfAbsent=true"
                alt="Generated content preview"
                className="relative aspect-[1.86] object-contain w-20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
