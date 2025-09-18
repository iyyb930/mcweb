import React from 'react';
import { Button } from '@/components/ui/button';
import { Notification } from '@/types/notification';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notification: Notification | null;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notification
}) => {
  if (!isOpen || !notification) return null;

  const handleKnow = () => {
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-[60]"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[61] w-[600px] max-w-[90vw]">
        <div className="bg-white rounded-[24px] p-8 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] relative max-h-[80vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-gray-600">
              {notification.type || 'System message'}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none w-6 h-6 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          
          {/* Content */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {notification.title || notification.message}
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              {notification.timestamp}
            </p>
            
            {notification.content && (
              <p className="text-gray-700 leading-relaxed text-base">
                {notification.content}
              </p>
            )}
            
            {!notification.content && (
              <p className="text-gray-700 leading-relaxed text-base">
                {notification.message}
              </p>
            )}
          </div>
          
          {/* Action Button */}
          <div className="flex justify-end">
            <Button 
              onClick={handleKnow}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-[12px] font-medium"
            >
              I Already Know
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};