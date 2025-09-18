import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [billingCycle, setBillingCycle] = useState<'yearly' | 'quarterly'>('yearly');

  const plans = [
    {
      name: 'Free',
      description: 'For starters and hobbyists that want to try out.',
      price: 'Free',
      features: [
        '10 users included',
        '2 GB of storage',
        'Help center access',
        'Email support'
      ],
      buttonText: 'Continue with Free',
      buttonVariant: 'outline' as const,
      popular: false
    },
    {
      name: 'Pro',
      description: 'For small teams that have less that 10 members.',
      price: billingCycle === 'yearly' ? '$72' : '$24',
      priceSubtext: billingCycle === 'yearly' ? '/per year' : '/per quarter',
      features: [
        '20 users included',
        '10 GB of storage',
        'Help center access',
        'Priority email support'
      ],
      buttonText: 'Get started',
      buttonVariant: 'default' as const,
      popular: true
    },
    {
      name: 'Team',
      description: 'For large teams that have more than 10 members.',
      price: billingCycle === 'yearly' ? '$90' : '$30',
      priceSubtext: billingCycle === 'yearly' ? '/per user/per year' : '/per user/per quarter',
      features: [
        '50 users included',
        '30 GB of storage',
        'Help center access',
        'Phone & email support'
      ],
      buttonText: 'Contact us',
      buttonVariant: 'outline' as const,
      popular: false
    }
  ];

  const handlePlanSelect = (planName: string) => {
    console.log(`Selected plan: ${planName} with ${billingCycle} billing`);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full mx-4 p-6 rounded-[24px]">
        <DialogHeader className="flex flex-row items-center justify-between pb-4">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Manage Subscription
          </DialogTitle>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </DialogHeader>
        
        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[48px] flex items-center justify-center ${
              billingCycle === 'yearly'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pay Yearly
            {billingCycle === 'yearly' && (
              <Badge className="ml-2 bg-blue-500 text-white text-xs px-2 py-1">
                Save 25%
              </Badge>
            )}
          </button>
          <button
            onClick={() => setBillingCycle('quarterly')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[48px] flex items-center justify-center ${
              billingCycle === 'quarterly'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pay Quarterly
          </button>
        </div>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 border-2 transition-all ${
                plan.popular
                  ? 'border-blue-500 bg-blue-50/30'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white px-3 py-1 text-xs">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  {plan.priceSubtext && (
                    <span className="text-sm text-gray-500 ml-1">
                      {plan.priceSubtext}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.buttonVariant}
                className={`w-full py-3 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : plan.buttonVariant === 'outline'
                    ? 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    : ''
                }`}
                onClick={() => handlePlanSelect(plan.name)}
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};