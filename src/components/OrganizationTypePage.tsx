import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from './MascotCreationHeader';
import { Building2, User } from 'lucide-react';
import { toast } from 'sonner';

export const OrganizationTypePage: React.FC = () => {
  const navigate = useNavigate();
  
  // 问卷进度：第2步
  const progressPercentage = 50;

  const handleCompanySelect = () => {
    navigate('/brand-info');
  };

  const handlePersonalSelect = () => {
    navigate('/brand-info');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header progress={progressPercentage} />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-black mb-4">
            Pick your organization type
          </h1>
          <p className="text-gray-600 text-lg">
            Knowing your info will help us pick symbols, colors, and more.
          </p>
        </div>
        
        {/* Organization Type Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Company Card */}
          <div 
            onClick={handleCompanySelect}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-8 cursor-pointer hover:bg-gray-100 transition-colors h-full flex flex-col"
          >
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="text-center flex-1">
              <h3 className="text-xl font-semibold text-black mb-4">
                Company
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Create a professional mascot image for your brand, event, competition, or business project.
              </p>
            </div>
          </div>

          {/* Personal Card */}
          <div 
            onClick={handlePersonalSelect}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-8 cursor-pointer hover:bg-gray-100 transition-colors h-full flex flex-col"
          >
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="text-center flex-1">
              <h3 className="text-xl font-semibold text-black mb-4">
                Personal
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Create a custom mascot for yourself, your personal projects, or social media.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};