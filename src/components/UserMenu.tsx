import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import InvitationModal from './InvitationModal';
import { SubscriptionModal } from './SubscriptionModal';
import { CreditsModal } from './CreditsModal';
import creditIcon from '@/assets/credit.svg';

interface UserMenuProps {
  children: React.ReactNode;
}

const UserMenu: React.FC<UserMenuProps> = ({ children }) => {
  const [showInvitationModal, setShowInvitationModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showCreditsModal, setShowCreditsModal] = useState(false);
  const navigate = useNavigate();

  const handleMenuClick = (action: string) => {
    if (action === 'invitation') {
      setShowInvitationModal(true);
      return;
    }
    if (action === 'upgrade') {
      setShowSubscriptionModal(true);
      return;
    }
    if (action === 'my-mascots') {
      navigate('/my-mascots');
      return;
    }
    if (action === 'mascot-generator') {
      navigate('/mascot-generator');
      return;
    }
    console.log(`User menu action: ${action}`);
  };

  const handleCopyInvite = (url: string) => {
    console.log('Invite URL copied:', url);
    // You could add a toast notification here
  };

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          {children}
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0 rounded-[14px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10),0_2px_4px_-2px_rgba(0,0,0,0.10)] bg-white z-50" align="end">
          <div className="p-4">
            {/* User Profile Section */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white text-lg font-semibold">
                T
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">tony</h3>
                <p className="text-sm text-gray-500">tony@google.com</p>
              </div>
            </div>

            {/* Plan Info */}
            <div 
              className="mb-4 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
              onClick={() => setShowCreditsModal(true)}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-900">Free</span>
                <div className="flex items-center gap-1">
                  <img src={creditIcon} alt="credit" className="w-4 h-4" />
                  <span className="text-sm text-gray-600">653 credits</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-black h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            {/* Upgrade Button */}
            <Button 
              className="w-full mb-4 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg"
              onClick={() => handleMenuClick('upgrade')}
            >
              Upgrade plan
            </Button>

            <Separator className="mb-2" />

            {/* Menu Items */}
            <div className="space-y-1">
              <button
                className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => handleMenuClick('my-mascots')}
              >
                My Mascots
              </button>
              <button
                className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => handleMenuClick('mascot-generator')}
              >
                Mascot Generator
              </button>
              <button
                className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => handleMenuClick('manage-subscription')}
              >
                Manage Subscription
              </button>
              <button
                className="w-full text-left px-3 py-2.5 text-sm text-blue-500 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2"
                onClick={() => handleMenuClick('invitation')}
              >
                <span>Invitation</span>
                <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0L5.5 5H0l4.5 3.5L2.5 16 8 12l5.5 4-2-7.5L16 5h-5.5L8 0z"/>
                  </svg>
                </div>
              </button>

              <Separator className="my-2" />

              <button
                className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => handleMenuClick('logout')}
              >
                Log Out
              </button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <InvitationModal
        isOpen={showInvitationModal}
        onClose={() => setShowInvitationModal(false)}
        onCopy={handleCopyInvite}
      />

      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
      />

      <CreditsModal
        isOpen={showCreditsModal}
        onClose={() => setShowCreditsModal(false)}
      />
    </>
  );
};

export default UserMenu;