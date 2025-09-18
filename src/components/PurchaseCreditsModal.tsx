import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { X } from 'lucide-react';
import creditIcon from '@/assets/credit.svg';
import forestImage from '@/assets/forest-aerial.png';
import { PaymentProcessingModal } from './PaymentProcessingModal';
import { useToast } from '@/hooks/use-toast';

interface PurchaseCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PurchaseCreditsModal: React.FC<PurchaseCreditsModalProps> = ({ isOpen, onClose }) => {
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [showPaymentProcessing, setShowPaymentProcessing] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { toast } = useToast();

  const creditPackages = [
    { credits: 1000, price: 50, perCredit: 0.05 },
    { credits: 1000, price: 50, perCredit: 0.05 },
    { credits: 1000, price: 50, perCredit: 0.05 },
    { credits: 1000, price: 50, perCredit: 0.05 }
  ];

  const handlePurchase = () => {
    // 模拟调用 Stripe 的流程
    setShowPaymentProcessing(true);
    
    // 模拟支付处理时间（3秒后自动成功）
    setTimeout(() => {
      setShowPaymentProcessing(false);
      onClose(); // 关闭购买弹框
      toast({
        title: "支付成功！",
        description: `已成功购买 ${creditPackages[selectedPackage].credits.toLocaleString()} 积分`,
      });
    }, 3000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] rounded-[24px] p-0 bg-white overflow-hidden h-[600px]">
        <div className="flex h-full">
          {/* Left side - Forest image */}
          <div className="w-1/2 h-full relative">
            {/* Loading skeleton */}
            {!imageLoaded && (
              <Skeleton className="w-full h-full rounded-none" />
            )}
            
            {/* Background image */}
            <div 
              className={`w-full h-full bg-cover bg-center transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${forestImage})`
              }}
            />
            
            {/* Hidden image to track loading */}
            <img
              src={forestImage}
              alt=""
              className="hidden"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
            />
          </div>

          {/* Right side - Content */}
          <div className="w-1/2 p-6 flex flex-col h-full">
            {/* Header */}
            <DialogHeader className="flex flex-row items-center justify-between mb-4">
              <div>
                <DialogTitle className="text-xl font-semibold text-gray-900">
                  Credits Purchase
                </DialogTitle>
                <p className="text-sm text-gray-500 mt-1">Manage your mascots</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </DialogHeader>

            {/* Credit Packages */}
            <div className="space-y-3 mb-6 flex-1">
              {creditPackages.map((pkg, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPackage === index 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPackage(index)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedPackage === index 
                          ? 'border-blue-500 bg-blue-500' 
                          : 'border-gray-300'
                      } flex items-center justify-center`}>
                        {selectedPackage === index && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {pkg.credits.toLocaleString()} credits
                        </div>
                        <div className="text-sm text-gray-500">
                          ${pkg.perCredit.toFixed(2)} per credit
                        </div>
                      </div>
                    </div>
                    <div className="text-xl font-semibold text-gray-900">
                      ${pkg.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Current Credits */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">My Credits</span>
                <img src={creditIcon} alt="credit" className="w-4 h-4" />
                <span className="text-sm font-semibold text-blue-500">1600</span>
              </div>
              <span className="text-sm text-gray-500">1 image=4 credits</span>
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
                onClick={handlePurchase}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              >
                Purchase Now
              </Button>
            </div>
          </div>
        </div>

        <PaymentProcessingModal
          isOpen={showPaymentProcessing}
          onClose={() => setShowPaymentProcessing(false)}
        />
      </DialogContent>
    </Dialog>
  );
};