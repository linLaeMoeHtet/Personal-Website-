import React, { useState } from 'react';
import { X, Copy, Check, QrCode, Share2, ExternalLink } from 'lucide-react';
import { SocialLink } from '../types/profile';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileName: string;
  email: string;
  socialLinks: SocialLink[];
  onFeedback: (msg: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  profileName,
  email,
  socialLinks,
  onFeedback,
}) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://profile-hub.dev';

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    onFeedback('Profile URL copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profileName} | Personal Profile`,
          text: `View ${profileName}'s profile, education credentials, and GitHub.`,
          url: currentUrl,
        });
      } catch {
        // user cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const qrModules = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0],
    [0,1,0,0,1,0,1,0,1,0,0,1,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,1,0,0,1,0],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,1,0,1,0,1,0,1,0,1,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,0],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,1,1],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md p-6 bg-white dark:bg-[#1d1d1f] rounded-2xl border border-black/[0.08] dark:border-white/[0.1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff]" />
            <h3 className="text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              Share Profile
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="my-6 flex flex-col items-center justify-center p-6 bg-[#f5f5f7] dark:bg-[#242426] rounded-xl">
          <div className="p-3 bg-white rounded-xl border border-black/[0.06]">
            <svg
              className="w-40 h-40 text-[#1d1d1f]"
              viewBox="0 0 17 17"
              shapeRendering="crispEdges"
            >
              {qrModules.map((row, rIdx) =>
                row.map((val, cIdx) =>
                  val === 1 ? (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={cIdx}
                      y={rIdx}
                      width={1}
                      height={1}
                      fill="currentColor"
                    />
                  ) : null
                )
              )}
            </svg>
          </div>
          <p className="text-xs font-mono-data text-[#6e6e73] dark:text-[#a1a1a6] mt-3 flex items-center gap-1.5">
            <QrCode className="w-3.5 h-3.5" />
            Scan to open profile
          </p>
        </div>

        <div className="space-y-2.5">
          <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80">
            Direct Profile URL
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="w-full px-3 py-2 text-xs font-mono-data rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] select-all focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center justify-between text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-2.5">
            <span className="font-mono-data">Direct Links</span>
            <button
              onClick={handleNativeShare}
              className="text-[#0066cc] dark:text-[#2997ff] hover:underline flex items-center gap-1"
            >
              System Share <ExternalLink className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-3 text-xs">
            {socialLinks.map((sl) => (
              <a
                key={sl.id}
                href={sl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066cc] dark:text-[#2997ff] hover:underline whitespace-nowrap"
              >
                {sl.label}
              </a>
            ))}
            <span aria-hidden="true" className="text-[#86868b]">·</span>
            <a
              href={`mailto:${email}`}
              className="text-[#0066cc] dark:text-[#2997ff] hover:underline whitespace-nowrap"
            >
              Direct Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
