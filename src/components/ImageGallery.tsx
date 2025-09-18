import React from 'react';
import { ImageCard } from './ImageCard';

interface ImageGalleryProps {
  images?: Array<{
    id: string;
    src: string;
    alt?: string;
    variantCount?: number;
  }>;
  isLoading?: boolean;
  queuePosition?: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images = [],
  isLoading = false,
  queuePosition = "12/43"
}) => {
  const handleImageClick = (imageId: string) => {
    console.log('Image clicked:', imageId);
  };

  return (
    <section className="w-full max-w-full mt-2">
      <div className="flex w-full gap-4 flex-wrap">
        <ImageCard
          isLoading={isLoading}
          queuePosition={queuePosition}
        />
        <ImageCard />
        <ImageCard
          src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/211622cb9b9e656d0d69be859df0f5c3f8c2b86c?placeholderIfAbsent=true"
          alt="Generated artwork 1"
          variantCount={4}
          onClick={() => handleImageClick('image1')}
        />
        <ImageCard
          src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/211622cb9b9e656d0d69be859df0f5c3f8c2b86c?placeholderIfAbsent=true"
          alt="Generated artwork 2"
          variantCount={4}
          onClick={() => handleImageClick('image2')}
        />
      </div>
      <div className="flex min-h-16 w-full mt-4 max-md:max-w-full" />
    </section>
  );
};
