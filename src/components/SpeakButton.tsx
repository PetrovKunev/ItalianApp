'use client';

import { speakItalian } from '@/lib/progress';

export default function SpeakButton({ text, size = 'md' }: { text: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <button
      onClick={() => speakItalian(text)}
      className={`${sizeClasses[size]} rounded-full bg-terracotta/10 dark:bg-terracotta/20 text-terracotta hover:bg-terracotta/20 dark:hover:bg-terracotta/30 flex items-center justify-center transition-all active:scale-95`}
      title="Произнеси"
    >
      🔊
    </button>
  );
}
