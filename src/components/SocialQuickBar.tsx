import React from 'react';
import { SocialLink } from '../types/profile';
import { SocialIcon } from './SocialIcon';
import { ExternalLink } from 'lucide-react';

interface SocialQuickBarProps {
  socialLinks: SocialLink[];
}

export const SocialQuickBar: React.FC<SocialQuickBarProps> = ({ socialLinks }) => {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <span className="text-xs font-mono-data text-stone-500 dark:text-stone-400 mr-1 shrink-0">
        Direct Social Account:
      </span>
      {socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${link.label} (${link.username})`}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-white rounded-lg transition-all duration-150 hover:scale-[1.02] active:scale-95 shadow-xs shrink-0"
        >
          <SocialIcon platform={link.platform} className="w-4 h-4" />
          <span className="whitespace-nowrap">{link.label} ({link.username})</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-75" />
        </a>
      ))}
    </div>
  );
};
