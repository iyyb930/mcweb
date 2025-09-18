import React from 'react';
import { ActionButtons } from './ActionButtons';

interface ChatMessageProps {
  message: string;
  timestamp: string;
  onCopy?: () => void;
  onReuseSettings?: () => void;
  onRegenerate?: () => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  timestamp,
  onCopy,
  onReuseSettings,
  onRegenerate
}) => {
  return (
    <article className="group justify-between relative flex w-full max-w-full mt-2 py-3 rounded-xl hover:bg-gray-50/50 transition-colors">
      <div className="z-0 flex min-w-60 gap-6 text-sm text-zinc-700 font-normal leading-5 justify-between flex-wrap w-[90%] max-md:max-w-full">
        <p className="text-zinc-700 max-md:max-w-full">
          {message}
        </p>
        <img
          src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/f215bf9ba72ea3df79f9c35006de854dffc37640?placeholderIfAbsent=true"
          alt="Message status indicator"
          className="aspect-[4] object-contain w-[80px] min-h-[20px] shrink-0"
        />
      </div>
      <time className="z-0 flex min-h-4 flex-col items-center justify-center text-xs text-zinc-400 font-normal leading-none w-[72px]">
        <span className="text-zinc-400">{timestamp}</span>
      </time>
      <ActionButtons
        onCopy={onCopy}
        onReuseSettings={onReuseSettings}
        onRegenerate={onRegenerate}
      />
    </article>
  );
};
