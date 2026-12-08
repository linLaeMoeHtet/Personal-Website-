export type SocialPlatform = 'github' | 'email' | 'website';

export type SocialCategory = 'all' | 'code' | 'professional' | 'creative' | 'social';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  username: string;
  url: string;
  category: SocialCategory;
  description: string;
  highlight?: boolean;
  color?: string;
}

export interface GedSubjectScore {
  subject: string;
  language: string;
  date: string;
  score: number;
  percentile: number;
  status: string;
}

export interface EducationCredential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  summary: string;
  highlights: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  secondaryPdfUrl?: string;
  secondaryPdfLabel?: string;
  verifyUrl?: string;
  gedScores?: GedSubjectScore[];
  gedTotal?: number;
}

export interface FutureGoal {
  id: string;
  title: string;
  focusArea: string;
  description: string;
  impactPoints: string[];
}

export interface CertificateSkill {
  id: string;
  title: string;
  issuer: string;
  date: string;
  certificateId: string;
  details: string;
  pdfUrl: string;
}

export interface PersonalInterest {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  photoUrl?: string;
  photoCaption?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  timezone: string;
  bio: string;
  avatarUrl: string;
  coverBannerUrl: string;
  email: string;
  availableForWork: boolean;
  availabilityNote: string;
  socialLinks: SocialLink[];
  educationCredentials: EducationCredential[];
  futureGoals: FutureGoal[];
  certificateSkills: CertificateSkill[];
  personalInterests: PersonalInterest[];
}
