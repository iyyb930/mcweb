import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MoreHorizontal, Download, Edit3, Trash2, Maximize2, Scissors, X } from 'lucide-react';

interface ImagePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt?: string;
  variantCount?: number;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  isOpen,
  onClose,
  src,
  alt,
  variantCount
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-none w-full h-full p-0 bg-transparent border-0 shadow-none">
        <div 
          className="relative w-full h-full flex flex-col"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-30 w-10 h-10 flex items-center justify-center bg-black/60 hover:bg-black/80 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image container */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div 
              className="relative max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={src}
                alt={alt || 'Generated image preview'}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              {variantCount && (
                <div className="absolute top-4 right-4 bg-black/60 flex items-center justify-center px-3 py-1 rounded-full text-sm text-white">
                  <span>+{variantCount}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons at bottom */}
          <div 
            className="flex justify-center pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-3">
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="h-10 w-10 p-0 text-gray-700 hover:bg-gray-200 rounded-full"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-1" align="center">
                  <div className="flex flex-col">
                    <Button 
                      variant="ghost" 
                      className="justify-start text-sm h-auto py-2 px-3"
                      onClick={() => console.log('Delete clicked')}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="justify-start text-sm h-auto py-2 px-3"
                      onClick={() => console.log('Upscale clicked')}
                    >
                      <Maximize2 className="h-4 w-4 mr-2" />
                      Upscale
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="justify-start text-sm h-auto py-2 px-3"
                      onClick={() => console.log('Remove Background clicked')}
                    >
                      <Scissors className="h-4 w-4 mr-2" />
                      Remove Background
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
              
              <Button 
                variant="ghost" 
                size="sm"
                className="h-10 w-10 p-0 text-gray-700 hover:bg-gray-200 rounded-full"
                onClick={() => console.log('Download clicked')}
              >
                <Download className="h-5 w-5" />
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm"
                className="h-10 w-10 p-0 text-gray-700 hover:bg-gray-200 rounded-full"
                onClick={() => console.log('Edit clicked')}
              >
                <Edit3 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};