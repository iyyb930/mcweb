import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import UserTypeCard from './UserTypeCard';

interface UserType {
  id: string;
  label: string;
  imageUrl: string;
}

const userTypes: UserType[] = [
  {
    id: 'everyone',
    label: 'Everyone',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/67f9959cf5cffbc556cbe90b407edbd3c19944eb?placeholderIfAbsent=true',
  },
  {
    id: 'babies',
    label: 'Babies',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a18959fe27f8ca09751b72e11162e9a1ff833afe?placeholderIfAbsent=true',
  },
  {
    id: 'children',
    label: 'Children',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/e38a0bf2a237ae47a65d32990a9456672f543c92?placeholderIfAbsent=true',
  },
  {
    id: 'teenage-girls',
    label: 'Teenage girls',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/aa0173df02ffc03b6173a166b95a139ed4af452e?placeholderIfAbsent=true',
  },
  {
    id: 'teenage-boys',
    label: 'Teenage boys',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/0aad99713118c47b2b1e9ecf8f1ae72f99fb1966?placeholderIfAbsent=true',
  },
  {
    id: 'adult-women',
    label: 'Adult women',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/a5cfdc12b3286afb9ce156b1ab7b0844efcd2554?placeholderIfAbsent=true',
  },
  {
    id: 'adult-men',
    label: 'Adult men',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/84a6d04f41c0fb128856bb4a0b6890096ccbc65b?placeholderIfAbsent=true',
  },
  {
    id: 'elderly',
    label: 'Elderly',
    imageUrl: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/5146f588e6bfc2b92ba6905b5b035ce3a5cb9ad1?placeholderIfAbsent=true',
  },
];

const UserTypeSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const handleTypeSelect = (typeId: string) => {
    setSelectedTypes(prev => {
      if (prev.includes(typeId)) {
        return prev.filter(id => id !== typeId);
      } else {
        return [...prev, typeId];
      }
    });
  };

  const handleSkip = () => {
    console.log('Skipping user type selection');
    // Skip also goes to next step but with empty selection
    navigate('/mascot-style-selection');
  };

  const handleContinue = () => {
    console.log('Selected user types:', selectedTypes);
    // Navigate to mascot style selection page
    navigate('/mascot-style-selection');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedTypes.length > 0) {
      handleContinue();
    } else {
      handleSkip();
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <form onSubmit={handleSubmit}>
        {/* Header Section */}
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-black mb-4">
              Pick your target user type
            </h1>
            <p className="text-gray-600 text-lg">
              Selecting your target user type （multiple selections allowed）
            </p>
          </div>
          <button
            type="button"
            onClick={selectedTypes.length > 0 ? handleContinue : handleSkip}
            className={`px-6 py-2 rounded-full text-base font-medium transition-colors flex items-center gap-2 ${
              selectedTypes.length > 0 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
            }`}
          >
            {selectedTypes.length > 0 ? 'Continue' : 'Skip'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <section 
          className="flex w-full gap-[33px] text-[19px] text-zinc-900 font-normal flex-wrap mt-8 max-md:max-w-full"
          role="group"
          aria-labelledby="user-type-heading"
        >
          <h2 id="user-type-heading" className="sr-only">
            Select target user types
          </h2>
          {userTypes.map((userType) => (
            <UserTypeCard
              key={userType.id}
              id={userType.id}
              label={userType.label}
              imageUrl={userType.imageUrl}
              isSelected={selectedTypes.includes(userType.id)}
              onSelect={handleTypeSelect}
            />
          ))}
        </section>

        <input
          type="hidden"
          name="selectedUserTypes"
          value={selectedTypes.join(',')}
        />
      </form>
    </main>
  );
};

export default UserTypeSelection;