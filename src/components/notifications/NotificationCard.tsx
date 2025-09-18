import React, { useState } from 'react';
import { Notification } from '@/types/notification';
import { NotificationModal } from './NotificationModal';

interface NotificationCardProps {
  notifications: Notification[];
  onNotificationsChange: (notifications: Notification[]) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notifications = [],
  onNotificationsChange,
  isOpen = true,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Defensive check to ensure notifications is always an array
  const safeNotifications = notifications || [];
  
  const unreadCount = safeNotifications.filter(n => !n.isRead).length;
  const displayNotifications = activeTab === 'all' 
    ? safeNotifications 
    : safeNotifications.filter(n => !n.isRead);

  const handleMarkAllAsRead = () => {
    onNotificationsChange(safeNotifications.map(n => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification);
    setIsModalOpen(true);
    // Mark as read when clicked
    onNotificationsChange(
      safeNotifications.map(n => n.id === notification.id ? { ...n, isRead: true } : n)
    );
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedNotification(null);
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-[24px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] z-50 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-zinc-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-zinc-900">Notifications</h3>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Mark all as read
            </button>
          )}
        </div>
        
        {/* Tabs */}
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === 'all' 
                ? 'text-blue-600 border-blue-600' 
                : 'text-zinc-500 border-transparent hover:text-zinc-700'
            }`}
          >
            All ({safeNotifications.length})
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === 'unread' 
                ? 'text-blue-600 border-blue-600' 
                : 'text-zinc-500 border-transparent hover:text-zinc-700'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb:hover]:bg-gray-400">
        {displayNotifications.length > 0 ? (
          displayNotifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`p-4 border-b border-zinc-50 hover:bg-zinc-50 cursor-pointer transition-colors ${
                !notification.isRead ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  !notification.isRead ? 'bg-blue-600' : 'bg-transparent'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-900 mb-1 leading-relaxed">
                    {notification.message}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5-5 5-5H15l-5 5z" />
              </svg>
            </div>
            <p className="text-sm text-zinc-500">No notifications</p>
          </div>
        )}
      </div>

      {/* Notification Modal */}
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        notification={selectedNotification}
      />
    </div>
  );
};