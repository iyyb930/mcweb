import React from 'react';
import { CharacterSelector } from './CharacterSelector';
import { Textarea } from '@/components/ui/textarea';

interface TemplateSettingsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCharacters: string[];
  onCharacterSelect: (characters: string[]) => void;
  prompt: string;
  onPromptChange: (prompt: string) => void;
}

export const TemplateSettingsOverlay: React.FC<TemplateSettingsOverlayProps> = ({
  isOpen,
  onClose,
  selectedCharacters,
  onCharacterSelect,
  prompt,
  onPromptChange
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="absolute inset-0 z-50 flex items-end justify-center"
      onClick={onClose}
    >
        <div 
        className="bg-white w-full rounded-t-xl p-4 mx-1"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-3">
          <div>
            <CharacterSelector
              selectedCharacters={selectedCharacters}
              onCharacterSelect={onCharacterSelect}
            />
          </div>

          <div>
            <h4 className="text-xs text-zinc-600 font-normal mb-2">Prompt (optional)</h4>
            <Textarea
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder="Enter a prompt here"
              className="w-full min-h-[80px] resize-none border-2 border-dashed border-gray-300 bg-gray-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
};