import React from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { X } from 'lucide-react';
import paymentIcon from '@/assets/payment.svg';

interface PaymentProcessingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentProcessingModal: React.FC<PaymentProcessingModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[24px] p-8 bg-white text-center">
        <VisuallyHidden>
          <DialogTitle>Payment Processing</DialogTitle>
          <DialogDescription>
            We are waiting for our service provider to verify your payment. Normally it takes 30 seconds.
          </DialogDescription>
        </VisuallyHidden>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Payment Icon */}
        <div className="flex justify-center mb-6">
          <img src={paymentIcon} alt="Payment processing" className="w-16 h-16" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Payment Processing
        </h2>

        {/* Description */}
        <div className="space-y-3 text-gray-600 mb-6">
          <p>
            We are waiting for our service provider to verify your payment. 
            Normally it takes 30 seconds.
          </p>
          <p>
            You can close the pop-up and refresh the page later to check.
          </p>
          <p>
            If your page doesn't redirect automatically, please{' '}
            <button className="text-blue-500 hover:underline">
              click here.
            </button>
          </p>
        </div>

        {/* Loading Animation */}
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-500 border-t-transparent"></div>
        </div>
      </DialogContent>
    </Dialog>
  );
};