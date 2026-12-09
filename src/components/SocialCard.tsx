import React, { useState } from 'react';
import { SocialLink } from '../types/profile';
import { SocialIcon } from './SocialIcon';
import { Copy, Check, ChevronRight } from 'lucide-react';

interface SocialCardProps {
  link: SocialLink;
  onCopyFeedback?: (message: string) => void;
}

export const SocialCard: React.FC<SocialCardProps> = ({ link, onCopyFeedback }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url);
    setCopied(true);
    onCopyFeedback?.(`Copied ${link.label} link to clipboard`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 min-w-0"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] shrink-0 transition-transform duration-200 group-hover:scale-105">
              <SocialIcon platform={link.platform} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                {link.label}
              </h3>
              <p className="text-xs font-mono-data text-[#6e6e73] dark:text-[#a1a1a6] truncate">
                {link.username}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            title={`Copy ${link.label} link`}
            className="p-2 rounded-full text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors shrink-0"
            aria-label={`Copy ${link.label} URL`}
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <p className="text-sm text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 leading-relaxed mb-5">
          {link.description}
        </p>
      </div>

      <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
        <span className="text-xs text-[#86868b] font-mono-data truncate">
          {link.url}
        </span>

        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors shrink-0"
        >
          <span>Open GitHub</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
