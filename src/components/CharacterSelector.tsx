import React, { useState } from 'react';

interface Character {
  id: string;
  src: string;
  alt: string;
  type: 'image' | 'add';
}

interface CharacterSelectorProps {
  selectedCharacters?: string[];
  onCharacterSelect?: (characters: string[]) => void;
}

export const CharacterSelector: React.FC<CharacterSelectorProps> = ({
  selectedCharacters = [],
  onCharacterSelect
}) => {
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: 'character1',
      src: 'https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/8fed1032c8b20f671dc1680c8d1a7912f56e8292?placeholderIfAbsent=true',
      alt: 'Character option 1',
      type: 'image'
    }
  ]);

  const handleAddCharacter = () => {
    const currentImageCount = characters.filter(c => c.type === 'image').length;
    if (currentImageCount >= 6) return; // Limit to 6 images max
    
    const newAddBox: Character = {
      id: `add-${characters.length + 1}`,
      src: '',
      alt: `Add character ${characters.length + 1}`,
      type: 'add'
    };
    setCharacters([...characters, newAddBox]);
  };

  const handleToggleSelection = (characterId: string) => {
    const newSelection = selectedCharacters.includes(characterId)
      ? selectedCharacters.filter(id => id !== characterId)
      : [...selectedCharacters, characterId];
    onCharacterSelect?.(newSelection);
  };

  const handleDeleteCharacter = (characterId: string) => {
    if (characters.filter(c => c.type === 'image').length > 1) {
      setCharacters(characters.filter(c => c.id !== characterId));
      // Remove from selection if it was selected
      if (selectedCharacters.includes(characterId)) {
        const newSelection = selectedCharacters.filter(id => id !== characterId);
        onCharacterSelect?.(newSelection);
      }
    }
  };

  const handleDeleteAddBox = (addBoxId: string) => {
    setCharacters(characters.filter(c => c.id !== addBoxId));
  };

  return (
    <section className="w-full">
      <header className="group flex min-h-4 w-full items-center text-xs text-zinc-600 font-normal leading-none justify-between hover:bg-gray-50/50 rounded-lg px-0 py-1 transition-colors">
        <h3 className="text-zinc-600 self-stretch my-auto">
          Includes Characters
        </h3>
        <button 
          onClick={handleAddCharacter}
          disabled={characters.filter(c => c.type === 'image').length >= 6}
          className={`opacity-0 group-hover:opacity-100 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
            characters.filter(c => c.type === 'image').length >= 6
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 cursor-pointer'
          }`}
          title={
            characters.filter(c => c.type === 'image').length >= 6
              ? '已达到最大数量限制(6个)'
              : '添加更多吉祥物'
          }
        >
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </header>
      <div className="grid grid-cols-3 gap-1 w-full mt-2">
        {characters.map((character) => (
          <div key={character.id} className="relative aspect-square group w-full mx-auto">
            {character.type === 'image' ? (
              <>
                <button
                  className={`w-full h-full hover:opacity-80 transition-all rounded-[14px] border-4 ${
                    selectedCharacters.includes(character.id)
                      ? 'border-blue-500 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleToggleSelection(character.id)}
                  aria-label={`Select ${character.alt}`}
                >
                  <img
                    src={character.src}
                    alt={character.alt}
                    className="w-full h-full object-cover rounded-[14px]"
                  />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const imageCount = characters.filter(c => c.type === 'image').length;
                    if (imageCount > 1) {
                      handleDeleteCharacter(character.id);
                    }
                  }}
                  className={`opacity-0 group-hover:opacity-100 absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center transition-all z-10 ${
                    characters.filter(c => c.type === 'image').length > 1 
                      ? 'bg-red-500 hover:bg-red-600 cursor-pointer' 
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                  aria-label={characters.filter(c => c.type === 'image').length > 1 ? "Delete character" : "Cannot delete last character"}
                  title={characters.filter(c => c.type === 'image').length > 1 ? "删除角色" : "至少需要保留一个角色"}
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <button
                  className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedCharacters.includes(character.id)
                      ? 'bg-blue-500 border-blue-500' 
                      : 'bg-white border-gray-300 hover:border-blue-400'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleSelection(character.id);
                  }}
                  aria-label="Toggle character selection"
                >
                  {selectedCharacters.includes(character.id) && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </>
            ) : (
              <div className="relative group w-full h-full">
                <button className="w-full h-full bg-gray-50 rounded-[14px] border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-blue-400 hover:bg-blue-50/50 transition-colors">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteAddBox(character.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 absolute top-1 right-1 w-5 h-5 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all"
                  aria-label="Delete add box"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};