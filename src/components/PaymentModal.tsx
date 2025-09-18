import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, CreditCard, Lock } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageInfo: {
    credits: number;
    price: number;
  };
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, packageInfo }) => {
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    cardholderName: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePayment = () => {
    console.log('Processing payment for:', packageInfo);
    console.log('Payment details:', formData);
    // Here you would integrate with Stripe
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[24px] p-0 bg-white">
        <div className="p-6">
          {/* Header */}
          <DialogHeader className="flex flex-row items-center justify-between mb-6">
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Complete your payment
            </DialogTitle>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogHeader>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">
                {packageInfo.credits.toLocaleString()} credits
              </span>
              <span className="text-lg font-semibold text-gray-900">
                ${packageInfo.price}
              </span>
            </div>
          </div>

          {/* Payment Form */}
          <div className="space-y-4">
            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full"
              />
            </div>

            {/* Card Information */}
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">
                Card information
              </Label>
              <div className="relative">
                <Input
                  placeholder="1234 1234 1234 1234"
                  value={formData.cardNumber}
                  onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                  className="w-full pr-10"
                />
                <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Input
                  placeholder="MM / YY"
                  value={formData.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                />
                <Input
                  placeholder="CVC"
                  value={formData.cvc}
                  onChange={(e) => handleInputChange('cvc', e.target.value)}
                />
              </div>
            </div>

            {/* Cardholder Name */}
            <div>
              <Label htmlFor="cardholder" className="text-sm font-medium text-gray-700 mb-2 block">
                Cardholder name
              </Label>
              <Input
                id="cardholder"
                placeholder="Full name on card"
                value={formData.cardholderName}
                onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 mt-4 p-3 bg-blue-50 rounded-lg">
            <Lock className="h-4 w-4 text-blue-500" />
            <span className="text-xs text-blue-700">
              Your payment information is secure and encrypted
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
            >
              Pay ${packageInfo.price}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};