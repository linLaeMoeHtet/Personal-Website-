/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_PROFILE } from './data/defaultProfile';
import { ProfileData } from './types/profile';
import { Header } from './components/Header';
import { SocialCard } from './components/SocialCard';
import { SocialQuickBar } from './components/SocialQuickBar';
import { ContactSection } from './components/ContactSection';
import { ShareModal } from './components/ShareModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { PdfViewerModal } from './components/PdfViewerModal';
import { Toast } from './components/Toast';
import {
  MapPin,
  Clock,
  Mail,
  GraduationCap,
  HeartHandshake,
  Activity,
  Watch,
  FileText,
  Award,
  Camera,
  Share2,
  Edit3,
  X,
  ChefHat,
  Waves,
  Compass,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';

interface ActivePdf {
  title: string;
  url: string;
  initialPage?: number;
}

interface ActivePhoto {
  title: string;
  caption: string;
  url: string;
}

const STORAGE_KEY = 'linlae_profile_v3';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('profile_theme');
      if (savedTheme) return savedTheme === 'dark';
      return false;
    }
    return false;
  });

  const [profile, setProfile] = useState<ProfileData>(() => {
    if (typeof window !== 'undefined') {
      const savedV3 = localStorage.getItem(STORAGE_KEY);
      if (savedV3) {
        try {
          return JSON.parse(savedV3);
        } catch {
          return DEFAULT_PROFILE;
        }
      }
      const savedV2 = localStorage.getItem('linlae_profile_v2');
      if (savedV2) {
        try {
          const parsed = JSON.parse(savedV2);
          return {
            ...DEFAULT_PROFILE,
            avatarUrl: parsed.avatarUrl || DEFAULT_PROFILE.avatarUrl,
            name: parsed.name || DEFAULT_PROFILE.name,
            title: parsed.title || DEFAULT_PROFILE.title,
            bio: parsed.bio || DEFAULT_PROFILE.bio,
            email: parsed.email || DEFAULT_PROFILE.email,
            location: parsed.location || DEFAULT_PROFILE.location,
            socialLinks: parsed.socialLinks || DEFAULT_PROFILE.socialLinks,
          };
        } catch {
          return DEFAULT_PROFILE;
        }
      }
    }
    return DEFAULT_PROFILE;
  });

  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [activePdf, setActivePdf] = useState<ActivePdf | null>(null);
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('profile_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('profile_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePdf(null);
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 3000);
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    setAvatarError(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const updated = { ...profile, avatarUrl: dataUrl };
      setAvatarError(false);
      handleSaveProfile(updated);
      showToast('Profile photo updated!');
    };
    reader.readAsDataURL(file);
  };

  const interestIcon = (id: string) => {
    switch (id) {
      case 'cooking':
        return <ChefHat className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />;
      case 'swimming':
        return <Waves className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />;
      case 'girl-scout':
        return <Compass className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />;
    }
  };

  const photoInterests = profile.personalInterests.filter((item) => Boolean(item.photoUrl));
  const textInterests = profile.personalInterests.filter((item) => !item.photoUrl);

  return (
    <div id="top" className="min-h-screen bg-white text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7] transition-colors selection:bg-[#0071e3]/20 selection:text-[#0071e3]">
      <Header
        name={profile.name}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onOpenShare={() => setIsShareOpen(true)}
      />

      <main>
        {/* BAND 1: PURE WHITE HERO & CREDENTIAL SUMMARY */}
        <section className="bg-white dark:bg-black pt-6 pb-16 transition-colors">
          <div className="max-w-6xl mx-auto px-6">
            {/* Cover Banner */}
            <div className="relative h-48 md:h-68 w-full rounded-2xl overflow-hidden bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src={profile.coverBannerUrl}
                alt="Profile Cover Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />

              <div className="absolute top-4 right-4">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 hover:bg-white text-[#1d1d1f] backdrop-blur-md text-xs font-medium transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#0071e3]" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Profile Identity Row */}
            <div className="relative px-2 sm:px-6 -mt-16 md:-mt-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.08] dark:border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-end gap-6">
                  {/* Photographic Portrait with Apple's Single Drop-Shadow */}
                  <div className="group relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#f5f5f7] dark:bg-[#1d1d1f] border-4 border-white dark:border-black apple-photo-shadow shrink-0">
                    {!avatarError ? (
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-[#f5f5f7] font-semibold text-2xl">
                        {profile.name.charAt(0)}
                      </div>
                    )}

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      title="Upload your profile photo"
                      className="absolute bottom-2 right-2 p-2 rounded-full bg-[#1d1d1f]/80 text-white hover:bg-[#1d1d1f] backdrop-blur-md transition-opacity"
                      aria-label="Upload new profile photo"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Display Headline & Metadata */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
                      Personal Profile &amp; Credentials
                    </p>

                    <h1 className="text-3xl sm:text-5xl md:text-[56px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.07] text-balance">
                      {profile.name}
                    </h1>

                    <p className="text-base md:text-lg font-normal text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80">
                      {profile.title}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e6e73] dark:text-[#a1a1a6] pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {profile.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {profile.timezone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Apple Capsule Action Buttons */}
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Direct Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsShareOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] bg-[#f5f5f7] dark:bg-[#1d1d1f] hover:bg-[#e8e8ed] dark:hover:bg-[#2a2a2d] border border-black/[0.06] dark:border-white/[0.1] rounded-full transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#2997ff]" />
                    <span>Share Profile</span>
                  </button>
                </div>
              </div>

              {/* Bio & Inline GitHub Link */}
              <div className="pt-7 space-y-4">
                {profile.availableForWork && (
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                    <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">Focus:</span>{' '}
                    {profile.availabilityNote}
                  </p>
                )}

                <p className="text-[17px] leading-[1.47] text-[#1d1d1f]/85 dark:text-[#f5f5f7]/85 max-w-3xl">
                  {profile.bio}
                </p>

                <SocialQuickBar socialLinks={profile.socialLinks} />
              </div>
            </div>

            {/* 4-Column Credential Summary Row on Studio Gray */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 p-7 rounded-2xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.04] dark:border-white/[0.06]">
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-semibold font-mono-data text-[#1d1d1f] dark:text-[#f5f5f7]">
                  689
                </div>
                <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">GED® Total Score (Pass)</div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-semibold font-mono-data text-[#0071e3] dark:text-[#2997ff]">
                  115
                </div>
                <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Duolingo English (CEFR B2)</div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-semibold font-mono-data text-[#1d1d1f] dark:text-[#f5f5f7]">
                  97th
                </div>
                <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">GED® Science Percentile</div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-semibold font-mono-data text-[#1d1d1f] dark:text-[#f5f5f7]">
                  41 hrs
                </div>
                <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">CS105 Python Certified</div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 2: STUDIO GRAY — GITHUB & EDUCATION CREDENTIALS */}
        <section className="bg-[#f5f5f7] dark:bg-[#161617] py-20 transition-colors">
          <div className="max-w-6xl mx-auto px-6 space-y-20">
            {/* GitHub Account */}
            <div id="github-account" className="scroll-mt-20">
              <div className="mb-8">
                <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] mb-2">
                  Social Account
                </p>
                <h2 className="text-3xl md:text-[40px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.1]">
                  GitHub Profile
                </h2>
                <p className="text-[17px] leading-[1.47] text-[#6e6e73] dark:text-[#a1a1a6] mt-2">
                  Click below to visit my official GitHub account directly.
                </p>
              </div>

              <div className="max-w-md">
                {profile.socialLinks.map((link) => (
                  <SocialCard
                    key={link.id}
                    link={link}
                    onCopyFeedback={showToast}
                  />
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div id="education" className="scroll-mt-20">
              <div className="mb-10">
                <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] mb-2">
                  Academic Credentials &amp; Scores
                </p>
                <h2 className="text-3xl md:text-[40px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.1]">
                  Education
                </h2>
              </div>

              <div className="space-y-6">
                {profile.educationCredentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="p-7 md:p-9 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] space-y-6"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
                          <GraduationCap className="w-4 h-4 shrink-0" />
                          <span>{cred.date}</span>
                        </div>
                        <h3 className="text-xl md:text-[28px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.14]">
                          {cred.title}
                        </h3>
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                          {cred.issuer}
                        </p>
                      </div>

                      {/* Apple Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        {cred.pdfUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setActivePdf({
                                title: cred.title,
                                url: cred.pdfUrl!,
                                initialPage: cred.id === 'ged-credential' ? 3 : 1,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>{cred.pdfLabel || 'View Certificate'}</span>
                          </button>
                        )}

                        {cred.secondaryPdfUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setActivePdf({
                                title: `${cred.title} — Diploma`,
                                url: cred.secondaryPdfUrl!,
                                initialPage: cred.id === 'ged-credential' ? 3 : 1,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] bg-[#f5f5f7] dark:bg-[#2a2a2d] hover:bg-[#e8e8ed] dark:hover:bg-[#36363a] rounded-full transition-colors"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>{cred.secondaryPdfLabel || 'View Diploma'}</span>
                          </button>
                        )}

                        {cred.verifyUrl && (
                          <a
                            href={cred.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline transition-opacity"
                          >
                            <span>Verify Official Link</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-[17px] leading-[1.47] text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 max-w-3xl">
                      {cred.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data text-[#6e6e73] dark:text-[#a1a1a6]">
                      {cred.highlights.map((hl, i) => (
                        <React.Fragment key={hl}>
                          <span className="text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">{hl}</span>
                          {i < cred.highlights.length - 1 && <span aria-hidden="true">·</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    {cred.gedScores && cred.gedScores.length > 0 && (
                      <div className="pt-5 border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-black/[0.08] dark:border-white/[0.08] text-[11px] font-mono-data text-[#6e6e73] dark:text-[#a1a1a6] uppercase tracking-wider">
                              <th className="py-2.5 pr-4 font-medium">GED® Subject Area</th>
                              <th className="py-2.5 px-4 font-medium">Test Date</th>
                              <th className="py-2.5 px-4 font-medium text-right">Score</th>
                              <th className="py-2.5 px-4 font-medium text-right">Percentile</th>
                              <th className="py-2.5 pl-4 font-medium text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.06] text-sm">
                            {cred.gedScores.map((row) => (
                              <tr key={row.subject} className="hover:bg-[#f5f5f7]/60 dark:hover:bg-white/[0.03] transition-colors">
                                <td className="py-3.5 pr-4 font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                                  {row.subject}
                                </td>
                                <td className="py-3.5 px-4 font-mono-data text-[#6e6e73] dark:text-[#a1a1a6]">
                                  {row.date}
                                </td>
                                <td className="py-3.5 px-4 font-mono-data font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] text-right">
                                  {row.score}
                                </td>
                                <td className="py-3.5 px-4 font-mono-data text-[#6e6e73] dark:text-[#a1a1a6] text-right">
                                  {row.percentile}th
                                </td>
                                <td className="py-3.5 pl-4 font-mono-data font-semibold text-[#0071e3] dark:text-[#2997ff] text-right">
                                  {row.status}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          {cred.gedTotal && (
                            <tfoot>
                              <tr className="border-t border-black/[0.12] dark:border-white/[0.14] bg-[#f5f5f7] dark:bg-[#242426] text-sm font-semibold">
                                <td className="py-3.5 pr-4 pl-3 rounded-l-lg text-[#1d1d1f] dark:text-[#f5f5f7]">
                                  Total Composite Score
                                </td>
                                <td className="py-3.5 px-4 font-mono-data text-[#6e6e73] dark:text-[#a1a1a6]">
                                  12/24/2025
                                </td>
                                <td className="py-3.5 px-4 font-mono-data text-[#0071e3] dark:text-[#2997ff] text-right">
                                  {cred.gedTotal}
                                </td>
                                <td className="py-3.5 px-4 font-mono-data text-[#86868b] text-right">
                                  —
                                </td>
                                <td className="py-3.5 pl-4 pr-3 rounded-r-lg font-mono-data text-[#1d1d1f] dark:text-[#f5f5f7] text-right">
                                  OVERALL PASS
                                </td>
                              </tr>
                            </tfoot>
                          )}
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 3: IMMERSIVE MATTE BLACK CHAPTER — FUTURE HEALTHCARE TECHNOLOGY */}
        <section id="future-goals" className="bg-black text-[#f5f5f7] py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-medium text-[#2997ff] mb-2">
                Future Vision
              </p>
              <h2 className="text-3xl md:text-[44px] font-apple-display font-semibold text-[#f5f5f7] leading-[1.08]">
                Healthcare Technology &amp; Smart Platforms.
              </h2>
              <p className="text-[17px] leading-[1.47] text-[#a1a1a6] mt-3">
                I aspire to build medical diagnostic devices, personal health-tracking wearables, and connected everyday platforms like Your Private Chef.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {profile.futureGoals.map((goal, idx) => (
                <div
                  key={goal.id}
                  className="p-7 rounded-2xl bg-[#1d1d1f] border border-white/[0.08] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[#242426] text-[#2997ff] flex items-center justify-center shrink-0">
                        {goal.id === 'future-xray' ? (
                          <Activity className="w-5 h-5" />
                        ) : goal.id === 'future-watch' ? (
                          <Watch className="w-5 h-5" />
                        ) : (
                          <ShoppingBag className="w-5 h-5" />
                        )}
                      </div>
                      <span className="text-[11px] font-mono-data text-[#86868b] text-right">
                        0{idx + 1}. {goal.focusArea}
                      </span>
                    </div>

                    <h3 className="text-2xl font-apple-display font-semibold text-[#f5f5f7] leading-[1.14]">
                      {goal.title}
                    </h3>

                    <p className="text-[15px] leading-[1.5] text-[#f5f5f7]/80">
                      {goal.description}
                    </p>
                  </div>

                  <ul className="pt-5 border-t border-white/[0.08] space-y-2.5 text-xs text-[#a1a1a6]">
                    {goal.impactPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="text-[#2997ff] font-mono-data">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 4: PURE WHITE — SKILLS, PYTHON CERTIFICATE & PERSONAL LIFE / VOLUNTEERING */}
        <section id="skills" className="bg-white dark:bg-[#0a0a0b] py-20 scroll-mt-16 transition-colors">
          <div className="max-w-6xl mx-auto px-6 space-y-16">
            {/* Verified Programming Skill */}
            <div>
              <div className="mb-8">
                <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] mb-2">
                  Verified Programming Skill
                </p>
                <h2 className="text-3xl md:text-[40px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.1]">
                  Skills &amp; Certificates
                </h2>
              </div>

              <div className="space-y-4">
                {profile.certificateSkills.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-7 md:p-8 rounded-2xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.04] dark:border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data text-[#6e6e73] dark:text-[#a1a1a6]">
                        <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span>Issued {cert.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>ID: {cert.certificateId}</span>
                      </div>

                      <h3 className="text-xl md:text-[28px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {cert.title}
                      </h3>

                      <p className="text-xs sm:text-sm font-mono-data text-[#1d1d1f]/75 dark:text-[#f5f5f7]/75">
                        {cert.details}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setActivePdf({ title: cert.title, url: cert.pdfUrl })}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        <span>View Python Certificate</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Life, Hobbies & Community Service */}
            <div>
              <div className="mb-10">
                <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] mb-2">
                  Life Beyond Code
                </p>
                <h2 className="text-3xl md:text-[40px] font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.1]">
                  Personal Skills, Hobbies &amp; Volunteering
                </h2>
                <p className="text-[17px] leading-[1.47] text-[#6e6e73] dark:text-[#a1a1a6] mt-2 max-w-3xl">
                  I love helping others—from Girl Scouts and earthquake relief volunteering to supporting orphans, cooking, and swimming.
                </p>
              </div>

              {/* Photo Story Cards with Apple Single Drop-Shadow on Photographs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {photoInterests.map((item) => (
                  <div
                    key={item.id}
                    className="group rounded-2xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.05] dark:border-white/[0.08] p-5 space-y-5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhoto({
                          title: item.title,
                          caption: item.photoCaption || item.description,
                          url: item.photoUrl!,
                        })
                      }
                      className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-black/5 dark:bg-black apple-photo-shadow block text-left"
                    >
                      <img
                        src={item.photoUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <span className="text-xs font-medium text-white flex items-center gap-1">
                          View full photo <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="px-1 space-y-1.5">
                      <div className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
                        {item.subtitle}
                      </div>
                      <h3 className="text-xl font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Girl Scout, Cooking & Swimming Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {textInterests.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 rounded-2xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.05] dark:border-white/[0.08] space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#242426] flex items-center justify-center">
                      {interestIcon(item.id)}
                    </div>
                    <div>
                      <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                        {item.subtitle}
                      </div>
                      <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 5: STUDIO GRAY — DIRECT EMAIL CONTACT */}
        <ContactSection
          email={profile.email}
          location={profile.location}
          timezone={profile.timezone}
          availabilityNote={profile.availabilityNote}
          onFeedback={showToast}
        />
      </main>

      {/* QUIET APPLE FOOTER */}
      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] py-8 transition-colors">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
          <div>
            Copyright © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-5">
            {profile.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <span aria-hidden="true">|</span>
            <a
              href={`mailto:${profile.email}`}
              className="text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors"
            >
              {profile.email}
            </a>
          </div>

          <a
            href="#top"
            className="text-[#0066cc] dark:text-[#2997ff] hover:underline"
          >
            Back to Top
          </a>
        </div>
      </footer>

      {activePdf && (
        <PdfViewerModal
          title={activePdf.title}
          url={activePdf.url}
          initialPage={activePdf.initialPage}
          onClose={() => setActivePdf(null)}
        />
      )}

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-[#1d1d1f] rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/65 text-white hover:bg-black transition-colors"
              aria-label="Close photo"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-black flex items-center justify-center max-h-[75vh]">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="p-6">
              <h3 className="text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-1">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        profileName={profile.name}
        email={profile.email}
        socialLinks={profile.socialLinks}
        onFeedback={showToast}
      />

      <ProfileEditModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        onFeedback={showToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
