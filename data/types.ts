export type LanguageCode = 'en' | 'bn' | 'hi';

export type Nationality =
  | 'Bangladesh'
  | 'India'
  | 'Pakistan'
  | 'Nepal'
  | 'Philippines';

export type CurrentLocation =
  | 'Bangladesh'
  | 'India'
  | 'UAE'
  | 'Qatar'
  | 'Malaysia'
  | 'Pakistan'
  | 'Nepal'
  | 'Philippines';

export type PathwayTrack = 'student' | 'worker';

export type CurrencyCode = 'USD' | 'BDT' | 'INR' | 'EUR' | 'CAD' | 'AUD';

export interface LocalizedText {
  en: string;
  bn: string;
  hi: string;
}

export interface CostItem {
  id: string;
  label: string;
  category: 'visa' | 'medical' | 'biometrics' | 'language' | 'flight' | 'settlement';
  amountUSD: number;
  note: string;
  officialOnly: boolean;
}

export interface DocumentItem {
  id: string;
  title: string;
  plainExplanation: string;
  whereToGet: string;
  mandatory: boolean;
}

export interface ProcessPhase {
  id: string;
  phaseNumber: number;
  title: string;
  estimatedDays: string;
  description: string;
  checklistItem: string;
}

export interface OfficialSource {
  title: string;
  authority: string;
  url: string;
  verifiedDate: string;
}

export interface GuideSegment {
  timeStartSec: number;
  timeEndSec: number;
  heading: LocalizedText;
  caption: LocalizedText;
  visualStat: string;
}

export interface Pathway {
  slug: string;
  title: string;
  localizedTitle: LocalizedText;
  track: PathwayTrack;
  targetCountry: 'Canada' | 'Australia' | 'Germany' | 'Japan' | 'United Kingdom' | 'Italy';
  countryCode: string;
  visaSubclass: string;
  sectorOrSubject: string;
  rolesOrDegrees: string[];
  eligibleNationalities: Nationality[];
  acceptedCurrentLocations: CurrentLocation[];
  /** Highlighted contextual note for people applying from Gulf/Asia third countries */
  thirdCountryNote?: string;
  summary: LocalizedText;
  lastUpdated: string;
  processingTime: string;
  salaryOrOutcome: string;
  minAge: number;
  maxAge: number;
  minEducation: 'Secondary (SSC/10th)' | 'High School (HSC/12th)' | 'Vocational Diploma' | 'Bachelor Degree';
  minExperienceYears: number;
  languageRequirement: {
    test: string;
    minScore: string;
    numericIeltsEquivalent: number; // 0 if no English needed (e.g. JLPT/German)
    altLanguageCode?: 'de' | 'ja' | 'it';
  };
  estimatedTotalUSD: number;
  agencyAverageOverchargeUSD: number;
  criteriaBullets: {
    label: string;
    value: string;
  }[];
  documents: DocumentItem[];
  phases: ProcessPhase[];
  costs: CostItem[];
  officialSources: OfficialSource[];
  relatedTrainingSkills: string[];
  audioGuideDurationSec: number;
  audioGuideSegments: GuideSegment[];
}

export interface TrainingCenter {
  id: string;
  name: string;
  accreditation: string;
  accreditationNumber: string;
  country: Nationality | 'UAE';
  city: string;
  address: string;
  skillsCovered: string[];
  courseDuration: string;
  feeRangeUSD: string;
  schedule: string;
  website: string;
  phone: string;
  governmentApproved: boolean;
}

export interface VerifiedPartner {
  id: string;
  name: string;
  type: 'licensed-agency' | 'direct-employer';
  country: string;
  licenseNumber: string;
  issuingAuthority: string;
  verifiedDate: string;
  targetCountries: string[];
  specializations: string[];
  nationalitiesServed: Nationality[];
  feePolicy: string;
  website: string;
  contactEmail: string;
  notes: string;
}

export interface VerificationPortal {
  id: string;
  country: string;
  portalName: string;
  authority: string;
  whatYouCanVerify: string[];
  officialUrl: string;
  stepByStep: string[];
  helpline: string;
}

export interface RedFlagItem {
  id: string;
  title: string;
  explanation: string;
  safeAlternative: string;
}

export interface TrackedPathwayState {
  slug: string;
  startedAt: string;
  completedStepIds: string[];
  personalNotes: string;
}

export type CVTemplateId = 'europass' | 'canadian' | 'australian' | 'trade';

export interface CVWorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string;
}

export interface CVEducation {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
}

export interface CVDraft {
  template: CVTemplateId;
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  nationality: string;
  summary: string;
  skills: string;
  certifications: string;
  languages: string;
  experiences: CVWorkExperience[];
  education: CVEducation[];
}
