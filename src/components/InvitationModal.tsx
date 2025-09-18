import React from 'react';
import { Button } from '@/components/ui/button';

interface InvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  inviteUrl?: string;
  onCopy?: (url: string) => void;
}

const InvitationModal: React.FC<InvitationModalProps> = ({ 
  isOpen, 
  onClose, 
  inviteUrl = "https://mascotcraft.com/fdsffsfgsgg",
  onCopy 
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(inviteUrl);
    onCopy?.(inviteUrl);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-[600px] max-w-[90vw]">
        <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] relative">
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none w-6 h-6 flex items-center justify-center"
          >
            ×
          </button>
          
          {/* Title */}
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 pr-8">
            Invitation friends and earn rewards
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 mb-6 leading-relaxed text-base">
            For every friend you invite to join, you will receive{' '}
            <span className="text-blue-500 font-medium">60 credits</span>{' '}
            reward; If your referred friends make subsequent purchases, you will continue to receive additional rewards.
          </p>
          
          {/* URL Input Section */}
          <div className="flex items-stretch gap-3">
            <div className="flex-1 bg-gray-100 rounded-[12px] px-4 py-3 text-gray-700 min-h-[48px] flex items-center">
              <span className="truncate">{inviteUrl}</span>
            </div>
            <Button 
              onClick={handleCopy}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-[12px] font-medium min-w-[80px] h-[48px]"
            >
              Copy
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default InvitationModal;