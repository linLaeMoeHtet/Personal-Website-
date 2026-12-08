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
  ExternalLink,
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

const STORAGE_KEY = 'linlae_profile_v2';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('profile_theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [profile, setProfile] = useState<ProfileData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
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
        return <ChefHat className="w-5 h-5 text-amber-700 dark:text-amber-400" />;
      case 'swimming':
        return <Waves className="w-5 h-5 text-amber-700 dark:text-amber-400" />;
      case 'girl-scout':
        return <Compass className="w-5 h-5 text-amber-700 dark:text-amber-400" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-amber-700 dark:text-amber-400" />;
    }
  };

  const photoInterests = profile.personalInterests.filter((item) => Boolean(item.photoUrl));
  const textInterests = profile.personalInterests.filter((item) => !item.photoUrl);

  return (
    <div id="top" className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors selection:bg-amber-500/20 selection:text-amber-900 dark:selection:text-amber-200">
      <Header
        name={profile.name}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onOpenShare={() => setIsShareOpen(true)}
      />

      <main className="max-w-6xl mx-auto px-6 pt-6 pb-20">
        {/* HERO SECTION */}
        <section className="mb-14">
          {/* Cover Banner */}
          <div className="relative h-48 md:h-68 w-full rounded-3xl overflow-hidden bg-stone-200 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800">
            <img
              src={profile.coverBannerUrl}
              alt="Profile Cover Banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-stone-950/20 to-transparent" />

            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white text-stone-800 backdrop-blur-md text-xs font-semibold shadow-xs transition-all active:scale-95"
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-700" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Profile Identity Row */}
          <div className="relative px-4 sm:px-8 -mt-16 md:-mt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200/80 dark:border-stone-800">
              {/* Avatar + Primary Name Details */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-6">
                {/* Real Profile Photo Avatar with direct upload option */}
                <div className="group relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800 border-4 border-stone-50 dark:border-stone-950 shadow-xl shrink-0">
                  {!avatarError ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-bold text-2xl font-serif-display">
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
                    className="absolute bottom-2 right-2 p-2 rounded-lg bg-stone-900/85 text-white hover:bg-stone-900 opacity-90 hover:opacity-100 transition-opacity shadow-md"
                    aria-label="Upload new profile photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Name & Title */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono-data text-amber-700 dark:text-amber-400">
                    <span>Personal Profile &amp; Portfolio</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight text-balance">
                    {profile.name}
                  </h1>

                  <p className="text-sm md:text-base font-medium text-stone-600 dark:text-stone-300">
                    {profile.title}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 pt-1">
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

              {/* Action Buttons */}
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-xl hover:bg-stone-800 dark:hover:bg-white transition-all shadow-xs active:scale-95"
                >
                  <Mail className="w-4 h-4" />
                  <span>Direct Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsShareOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-all shadow-xs active:scale-95"
                >
                  <Share2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span>Share Profile</span>
                </button>
              </div>
            </div>

            {/* Bio & Direct GitHub Quick Link */}
            <div className="pt-6 space-y-4">
              {profile.availableForWork && (
                <div className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300">
                  <span className="font-semibold text-amber-800 dark:text-amber-400 font-mono-data">FOCUS:</span>
                  <span>{profile.availabilityNote}</span>
                </div>
              )}

              <p className="text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-3xl">
                {profile.bio}
              </p>

              <SocialQuickBar socialLinks={profile.socialLinks} />
            </div>
          </div>
        </section>

        {/* 4-COLUMN CREDENTIAL METRICS STRIP */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-xs">
            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold font-mono-data text-stone-900 dark:text-stone-100">
                689
              </div>
              <div className="text-xs text-stone-500 font-medium">GED® Total Score (Pass)</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold font-mono-data text-amber-700 dark:text-amber-400">
                115
              </div>
              <div className="text-xs text-stone-500 font-medium">Duolingo English (CEFR B2)</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold font-mono-data text-stone-900 dark:text-stone-100">
                97th
              </div>
              <div className="text-xs text-stone-500 font-medium">GED® Science Percentile</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold font-mono-data text-emerald-700 dark:text-emerald-400">
                41 hrs
              </div>
              <div className="text-xs text-stone-500 font-medium">CS105 Python Certified</div>
            </div>
          </div>
        </section>

        {/* SOCIAL ACCOUNT SECTION (GITHUB ONLY) */}
        <section id="github-account" className="mb-16 scroll-mt-24">
          <div className="mb-6">
            <p className="text-xs font-mono-data text-amber-700 dark:text-amber-400 mb-1">
              Social Account
            </p>
            <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              GitHub Profile
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              Click below to go directly to my official GitHub account.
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
        </section>

        {/* EDUCATION SECTION (Replaces Philosophy & Experience) */}
        <section id="education" className="mb-16 scroll-mt-24">
          <div className="mb-8">
            <p className="text-xs font-mono-data text-amber-700 dark:text-amber-400 mb-1">
              Academic Credentials &amp; Scores
            </p>
            <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              Education
            </h2>
          </div>

          <div className="space-y-6">
            {profile.educationCredentials.map((cred) => (
              <div
                key={cred.id}
                className="p-6 md:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-xs space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono-data text-amber-700 dark:text-amber-400">
                      <GraduationCap className="w-4 h-4 shrink-0" />
                      <span>{cred.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                      {cred.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                      {cred.issuer}
                    </p>
                  </div>

                  {/* Action Buttons for Official Certificates */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors shadow-xs"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-lg transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-950 rounded-lg transition-colors"
                      >
                        <span>Verify Official Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed max-w-3xl">
                  {cred.summary}
                </p>

                {/* Unboxed metadata highlights */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data text-stone-500 dark:text-stone-400">
                  {cred.highlights.map((hl, i) => (
                    <React.Fragment key={hl}>
                      <span className="text-stone-800 dark:text-stone-200 font-medium">{hl}</span>
                      {i < cred.highlights.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>

                {/* GED Official Subject Score Breakdown Table */}
                {cred.gedScores && cred.gedScores.length > 0 && (
                  <div className="pt-4 border-t border-stone-100 dark:border-stone-800 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 text-[11px] font-mono-data text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                          <th className="py-2.5 pr-4 font-medium">GED® Subject Area</th>
                          <th className="py-2.5 px-4 font-medium">Test Date</th>
                          <th className="py-2.5 px-4 font-medium text-right">Score</th>
                          <th className="py-2.5 px-4 font-medium text-right">Percentile</th>
                          <th className="py-2.5 pl-4 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 dark:divide-stone-800/80 text-xs sm:text-sm">
                        {cred.gedScores.map((row) => (
                          <tr key={row.subject} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/30 transition-colors">
                            <td className="py-3 pr-4 font-semibold text-stone-900 dark:text-stone-100">
                              {row.subject}
                            </td>
                            <td className="py-3 px-4 font-mono-data text-stone-500 dark:text-stone-400">
                              {row.date}
                            </td>
                            <td className="py-3 px-4 font-mono-data font-bold text-stone-900 dark:text-stone-100 text-right">
                              {row.score}
                            </td>
                            <td className="py-3 px-4 font-mono-data text-stone-600 dark:text-stone-300 text-right">
                              {row.percentile}th
                            </td>
                            <td className="py-3 pl-4 font-mono-data font-semibold text-emerald-700 dark:text-emerald-400 text-right">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {cred.gedTotal && (
                        <tfoot>
                          <tr className="border-t-2 border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/40 text-xs sm:text-sm font-bold">
                            <td className="py-3 pr-4 text-stone-900 dark:text-stone-100">
                              Total Composite Score
                            </td>
                            <td className="py-3 px-4 font-mono-data text-stone-500 dark:text-stone-400">
                              12/24/2025
                            </td>
                            <td className="py-3 px-4 font-mono-data text-amber-700 dark:text-amber-400 text-right">
                              {cred.gedTotal}
                            </td>
                            <td className="py-3 px-4 font-mono-data text-stone-500 text-right">
                              —
                            </td>
                            <td className="py-3 pl-4 font-mono-data text-emerald-700 dark:text-emerald-400 text-right">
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
        </section>

        {/* FUTURE GOALS & VISION SECTION (Replaces Featured Case Studies) */}
        <section id="future-goals" className="mb-16 scroll-mt-24">
          <div className="mb-8">
            <p className="text-xs font-mono-data text-amber-700 dark:text-amber-400 mb-1">
              Future Ambitions
            </p>
            <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              Future Vision in Healthcare Technology
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-2xl">
              I aspire to build medical diagnostic equipment and personal wearable devices that help protect human health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.futureGoals.map((goal, idx) => (
              <div
                key={goal.id}
                className="p-7 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-xs flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                      {idx === 0 ? <Activity className="w-5 h-5" /> : <Watch className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-mono-data text-stone-400">
                      0{idx + 1}. {goal.focusArea}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                    {goal.title}
                  </h3>

                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {goal.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2 text-xs text-stone-600 dark:text-stone-400">
                  {goal.impactPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-amber-700 dark:text-amber-400 font-mono-data">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS, PYTHON CERTIFICATE & PERSONAL LIFE / VOLUNTEERING */}
        <section id="skills" className="mb-16 scroll-mt-24 space-y-10">
          {/* Technical Certificate Block */}
          <div className="p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-xs">
            <div className="mb-6">
              <p className="text-xs font-mono-data text-amber-700 dark:text-amber-400 mb-1">
                Verified Programming Skill
              </p>
              <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                Skills &amp; Certificates
              </h2>
            </div>

            <div className="space-y-4">
              {profile.certificateSkills.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/80 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data text-stone-500 dark:text-stone-400">
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">{cert.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span>Issued {cert.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>ID: {cert.certificateId}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-stone-900 dark:text-stone-100">
                      {cert.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-mono-data text-stone-600 dark:text-stone-300">
                      {cert.details}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActivePdf({ title: cert.title, url: cert.pdfUrl })}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-xl hover:bg-stone-800 dark:hover:bg-white transition-colors shadow-xs"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Python Certificate (PDF)</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Life, Hobbies & Community Service */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-mono-data text-amber-700 dark:text-amber-400 mb-1">
                Life Beyond Code
              </p>
              <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                Personal Skills, Hobbies &amp; Volunteering
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                I love helping others—from Girl Scouts and earthquake relief volunteering to supporting orphans, cooking, and swimming.
              </p>
            </div>

            {/* Featured Photo Cards (Earthquake Volunteering & Orphanage Donations) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {photoInterests.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 overflow-hidden shadow-xs hover:shadow-lg transition-all"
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
                    className="relative aspect-4/3 w-full overflow-hidden bg-stone-100 dark:bg-stone-800 block text-left"
                  >
                    <img
                      src={item.photoUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-xs font-medium text-white">Click to view full photo</span>
                    </div>
                  </button>

                  <div className="p-6 space-y-2">
                    <div className="text-xs font-mono-data text-amber-700 dark:text-amber-400">
                      {item.subtitle}
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Girl Scout, Cooking & Swimming Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {textInterests.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center">
                    {interestIcon(item.id)}
                  </div>
                  <div>
                    <div className="text-[11px] font-mono-data text-stone-500 dark:text-stone-400">
                      {item.subtitle}
                    </div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIRECT EMAIL CONTACT SECTION */}
        <ContactSection
          email={profile.email}
          location={profile.location}
          timezone={profile.timezone}
          availabilityNote={profile.availabilityNote}
          onFeedback={showToast}
        />
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-stone-200/80 dark:border-stone-800 bg-white dark:bg-stone-950 py-10 transition-colors">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
              {profile.name}
            </span>
            <span className="text-xs text-stone-400 font-mono-data">
              · © {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs text-stone-500">
            {profile.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
            >
              {profile.email}
            </a>
          </div>

          <a
            href="#top"
            className="text-xs font-mono-data text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>

      {/* PDF Certificate Preview Modal (Canvas-rendered via PDF.js so Chrome never blocks it) */}
      {activePdf && (
        <PdfViewerModal
          title={activePdf.title}
          url={activePdf.url}
          initialPage={activePdf.initialPage}
          onClose={() => setActivePdf(null)}
        />
      )}

      {/* Photo Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-sm"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-stone-950/70 text-white hover:bg-stone-950 transition-colors"
              aria-label="Close photo"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-stone-950 flex items-center justify-center max-h-[75vh]">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="p-5">
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1">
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
