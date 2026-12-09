import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Check, User, Link as LinkIcon, Camera } from 'lucide-react';
import { ProfileData, SocialLink } from '../types/profile';
import { SocialIcon } from './SocialIcon';

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
  onFeedback: (msg: string) => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
  onReset,
  onFeedback,
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'socials'>('info');
  const [formData, setFormData] = useState<ProfileData>({ ...profile });

  useEffect(() => {
    if (isOpen) {
      setFormData({ ...profile });
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, avatarUrl: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleInfoChange = (field: keyof ProfileData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSocialChange = (index: number, field: keyof SocialLink, value: string) => {
    setFormData((prev) => {
      const updated = [...prev.socialLinks];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, socialLinks: updated };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onFeedback('Profile updated!');
    onClose();
  };

  const handleResetToDefault = () => {
    onReset();
    onFeedback('Profile reset to defaults.');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#1d1d1f] rounded-2xl border border-black/[0.08] dark:border-white/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] shrink-0">
          <div>
            <h2 className="text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              Edit Profile Details
            </h2>
            <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
              Update your photo, bio, email, or GitHub URL.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4 px-6 pt-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`inline-flex items-center gap-2 pb-3 px-1 text-xs font-medium border-b-2 transition-colors ${
              activeTab === 'info'
                ? 'border-[#0071e3] text-[#0071e3] dark:border-[#2997ff] dark:text-[#2997ff]'
                : 'border-transparent text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile Info</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('socials')}
            className={`inline-flex items-center gap-2 pb-3 px-1 text-xs font-medium border-b-2 transition-colors ${
              activeTab === 'socials'
                ? 'border-[#0071e3] text-[#0071e3] dark:border-[#2997ff] dark:text-[#2997ff]'
                : 'border-transparent text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>GitHub Link</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'info' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src={formData.avatarUrl}
                  alt={formData.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover object-top border border-black/[0.08] dark:border-white/[0.1] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                    Profile Photo
                  </div>
                  <p className="text-[11px] text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">
                    Choose an image file from your device to update your profile picture.
                  </p>
                </div>
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full cursor-pointer shrink-0 transition-colors">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Choose Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInfoChange('name', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1">
                    Headline Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => handleInfoChange('title', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => handleInfoChange('bio', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1">
                    Direct Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInfoChange('email', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInfoChange('location', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {formData.socialLinks.map((link, idx) => (
                <div
                  key={link.id}
                  className="p-4 rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.06] dark:border-white/[0.08] space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] flex items-center justify-center">
                      <SocialIcon platform={link.platform} className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {link.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#6e6e73] dark:text-[#a1a1a6] mb-0.5">Username</label>
                      <input
                        type="text"
                        value={link.username}
                        onChange={(e) => handleSocialChange(idx, 'username', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-mono-data rounded-lg bg-white dark:bg-[#1d1d1f] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#6e6e73] dark:text-[#a1a1a6] mb-0.5">Direct GitHub URL</label>
                      <input
                        type="url"
                        value={link.url}
                        onChange={(e) => handleSocialChange(idx, 'url', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-mono-data rounded-lg bg-white dark:bg-[#1d1d1f] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] rounded-full transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
