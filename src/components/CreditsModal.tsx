import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import creditIcon from '@/assets/credit.svg';
import { PurchaseCreditsModal } from './PurchaseCreditsModal';

interface CreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({ isOpen, onClose }) => {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const creditBreakdown = [
    { label: 'My Credits', value: 1600, hasIcon: true, color: 'text-blue-500' },
    { label: 'Membership', value: 1600, color: 'text-gray-600' },
    { label: 'Top-up', value: 1600, color: 'text-blue-500' },
    { label: 'Bonus', value: 1600, color: 'text-blue-500' }
  ];

  const transactions = [
    { title: 'Daily Free Points', date: '21:00:36  03-03-2025', amount: '+16', color: 'text-blue-500' },
    { title: 'Points expire and reset to 0', date: '21:00:36  03-03-2025', amount: '-23', color: 'text-red-500' },
    { title: 'Daily Free Points', date: '21:00:36  03-03-2025', amount: '+16', color: 'text-blue-500' },
    { title: 'Points expire and reset to 0', date: '21:00:36  03-03-2025', amount: '-23', color: 'text-red-500' },
    { title: 'Points expire and reset to 0', date: '21:00:36  03-03-2025', amount: '-23', color: 'text-red-500' },
    { title: 'Points expire and reset to 0', date: '21:00:36  03-03-2025', amount: '-23', color: 'text-red-500' }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[24px] p-0 bg-white">
        <div className="p-6">
          {/* Header */}
          <DialogHeader className="flex flex-row items-center justify-between mb-6">
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Credits Details
            </DialogTitle>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogHeader>

          {/* Credits Breakdown */}
          <div className="flex items-center justify-center gap-4 mb-6">
            {creditBreakdown.map((credit, index) => (
              <React.Fragment key={index}>
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">{credit.label}</div>
                  <div className={`text-lg font-semibold ${credit.color || 'text-gray-900'} flex items-center justify-center`}>
                    {credit.hasIcon && <img src={creditIcon} alt="credit" className="mr-1 w-5 h-5" />}
                    {credit.value}
                  </div>
                </div>
                {index === 0 && (
                  <div className="text-xl text-gray-400 font-light">=</div>
                )}
                {index > 0 && index < creditBreakdown.length - 1 && (
                  <div className="text-xl text-gray-400 font-light">+</div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg">
            <button className="flex-1 py-2 px-3 bg-white rounded-md text-sm font-medium text-gray-900 shadow-sm">
              All
            </button>
            <button className="flex-1 py-2 px-3 text-sm font-medium text-gray-600 hover:text-gray-900">
              Consumed
            </button>
            <button className="flex-1 py-2 px-3 text-sm font-medium text-gray-600 hover:text-gray-900">
              Get
            </button>
          </div>

          {/* Transactions */}
          <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
            {transactions.map((transaction, index) => (
              <div key={index} className="flex justify-between items-center py-2">
                <div>
                  <div className="text-sm font-medium text-gray-900">{transaction.title}</div>
                  <div className="text-xs text-gray-500">{transaction.date}</div>
                </div>
                <div className={`text-sm font-semibold ${transaction.color}`}>
                  {transaction.amount}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="text-xs text-gray-500 mb-4">
            The costs of generation can vary due to factors like quantity, style and size.{' '}
            <a href="#" className="text-blue-500 hover:underline">Credits Policy</a>
          </div>

          {/* Purchase Button */}
          <Button 
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg"
            onClick={() => setShowPurchaseModal(true)}
          >
            Purchase Credits
          </Button>
        </div>

        <PurchaseCreditsModal
          isOpen={showPurchaseModal}
          onClose={() => setShowPurchaseModal(false)}
        />
      </DialogContent>
    </Dialog>
  );
};