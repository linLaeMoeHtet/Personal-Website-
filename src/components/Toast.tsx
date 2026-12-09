import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1d1d1f]/90 dark:bg-[#f5f5f7]/95 backdrop-blur-xl text-white dark:text-[#1d1d1f] border border-white/10 dark:border-black/10 text-xs font-medium pointer-events-none">
      <CheckCircle className="w-4 h-4 text-[#2997ff] dark:text-[#0071e3] shrink-0" />
      <span>{message}</span>
    </div>
  );
};
