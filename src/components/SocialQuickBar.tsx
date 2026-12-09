import React from 'react';
import { SocialLink } from '../types/profile';
import { SocialIcon } from './SocialIcon';
import { ChevronRight } from 'lucide-react';

interface SocialQuickBarProps {
  socialLinks: SocialLink[];
}

export const SocialQuickBar: React.FC<SocialQuickBarProps> = ({ socialLinks }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${link.label} (${link.username})`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline transition-opacity shrink-0"
        >
          <SocialIcon platform={link.platform} className="w-4 h-4 text-[#1d1d1f] dark:text-[#f5f5f7]" />
          <span className="whitespace-nowrap">
            {link.label} ({link.username})
          </span>
          <ChevronRight className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
};
