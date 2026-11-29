import { RedFlagItem, VerificationPortal } from './types';

export const VERIFICATION_PORTALS: VerificationPortal[] = [
  {
    id: 'ver-canada',
    country: 'Canada',
    portalName: 'IRCC Application Status Tracker & Authorized Representative Check',
    authority: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    whatYouCanVerify: [
      'Your live Study Permit or Work Permit status using UCI & Application Number',
      'Whether an immigration consultant holds a valid CICC license',
      'Whether a college/university is an official DLI eligible for PGWP',
    ],
    officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-status.html',
    stepByStep: [
      'Demand your 10-digit UCI and Application Number (starts with S, W, or E).',
      'Log in directly to your personal IRCC portal—never rely on screenshots from an agent.',
      'Check any consultant’s license on the public CICC Register (college-ic.ca).',
    ],
    helpline: 'IRCC Client Support: 1-888-242-2100 (within Canada) / Webform abroad',
  },
  {
    id: 'ver-australia',
    country: 'Australia',
    portalName: 'VEVO — Visa Entitlement Verification Online',
    authority: 'Australian Department of Home Affairs',
    whatYouCanVerify: [
      'Instant authenticity of any Australian Student, 482, or MATES eVisa',
      'Exact work-hour rights, visa expiry date, and employer sponsorship conditions',
      'Registered Migration Agent (MARA) license verification',
    ],
    officialUrl: 'https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online',
    stepByStep: [
      'Open the free official VEVO website (only domain ending in .gov.au).',
      'Select Document Type "Passport" and Reference Type "Visa Grant Number" or "TRN".',
      'Enter your date of birth and passport number—genuine visas appear instantly.',
    ],
    helpline: 'Home Affairs Global Service Centre: +61 2 6196 0196',
  },
  {
    id: 'ver-uk',
    country: 'United Kingdom',
    portalName: 'GOV.UK Register of Licensed Sponsors & View and Prove eVisa',
    authority: 'UK Home Office / UKVI',
    whatYouCanVerify: [
      'Whether a UK care home, hospital, or company is legally allowed to sponsor workers',
      'Your active UK eVisa immigration status and share code',
      'CQC (Care Quality Commission) official rating of any care employer',
    ],
    officialUrl: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
    stepByStep: [
      'Download or search the official CSV Register of Licensed Sponsors on GOV.UK.',
      'Confirm the exact legal company name and city match your Certificate of Sponsorship (CoS).',
      'Check if the visa route explicitly lists "Skilled Worker" (Health & Care).',
    ],
    helpline: 'UKVI International Contact: +44 (0)300 790 6268',
  },
  {
    id: 'ver-germany',
    country: 'Germany',
    portalName: 'Consular Services Portal & Anabin Qualification Check',
    authority: 'German Federal Foreign Office',
    whatYouCanVerify: [
      'Official National D-Visa application status directly from the embassy',
      'Whether your German employer is registered in the German Commercial Register (Handelsregister)',
      'Whether your degree or vocational certificate is recognized (Anabin)',
    ],
    officialUrl: 'https://digital.diplo.de/',
    stepByStep: [
      'Always book visa appointments directly on digital.diplo.de or the embassy’s official VFS link.',
      'Verify any German company’s registration number (HRB/HRA) on handelsregister.de.',
      'Check your university status on anabin.kmk.org (must show H+ status).',
    ],
    helpline: 'Make it in Germany Hotline: +49 30 1815-1111',
  },
  {
    id: 'ver-italy',
    country: 'Italy',
    portalName: 'Portale Servizi ALI & Italian Chamber of Commerce (Registro Imprese)',
    authority: 'Italian Ministry of Interior',
    whatYouCanVerify: [
      'Authentic status of a Decreto Flussi work quota application',
      'Whether the hiring Italian employer legally exists (Partita IVA tax ID)',
      'Embassy / VFS verification of Nulla Osta before traveling',
    ],
    officialUrl: 'https://portaleservizi.dlci.interno.it/',
    stepByStep: [
      'Ask for the employer’s 11-digit Partita IVA and verify it is active on registroimprese.it.',
      'Verify the Nulla Osta protocol code directly via VFS Global / Embassy of Italy verification desk.',
      'Never pay cash based solely on a WhatsApp PDF of a "Nulla Osta".',
    ],
    helpline: 'VFS Italy Verification Desk / Local Embassy Consular Office',
  },
  {
    id: 'ver-home-agencies',
    country: 'Bangladesh & India (Origin Checks)',
    portalName: 'BMET Licensed Agency Check (BD) & eMigrate RA Check (India)',
    authority: 'BMET Bangladesh & MEA India',
    whatYouCanVerify: [
      'Whether a local recruiting agency holds an active, un-suspended RL (BD) or RA (India) license',
      'Authentic BMET Smart Clearance Card & Visa authenticity',
      'Official maximum government-permitted migration fee ceiling',
    ],
    officialUrl: 'https://emigrate.gov.in/',
    stepByStep: [
      'In Bangladesh: Visit bmet.gov.bd or Ami Probashi app and enter the agency’s 4-digit RL number.',
      'In India: Visit emigrate.gov.in → Recruiting Agent → List of Active RAs and search by license code.',
      'Refuse any payment to personal mobile wallets (bKash/UPI/cash) without an official company bank receipt.',
    ],
    helpline: 'Bangladesh Probash Bondhu: 16135 · India MADAD / PBSK: 1800-11-3090',
  },
];

export const SCAM_RED_FLAGS: RedFlagItem[] = [
  {
    id: 'rf-1',
    title: '“Guaranteed Visa — No IELTS, No Language, No Skills Needed”',
    explanation:
      'No agency can guarantee a government visa decision. Legitimate skilled pathways in Canada, Germany, Japan, UK, and Australia strictly verify skills and language.',
    safeAlternative: 'Check exact official language and skill rules on our Pathway Guide before spending a single dollar.',
  },
  {
    id: 'rf-2',
    title: 'Charging Money for a Job Offer, LMIA, CoS, or Nulla Osta',
    explanation:
      'In Canada, the UK, Australia, and Japan SSW, selling a job offer or charging the worker for sponsorship paperwork is a criminal offense.',
    safeAlternative: 'Use direct employer portals (NHS Jobs, Job Bank Canada, Make-it-in-Germany) or zero-fee state agencies.',
  },
  {
    id: 'rf-3',
    title: 'Offer Letter Sent from a Gmail / Yahoo / WhatsApp Account',
    explanation:
      'Real foreign universities, hospitals, and companies communicate from official company domains (.de, .nhs.uk, .ca, .edu.au) and never send unverified WhatsApp PDFs.',
    safeAlternative: 'Look up the employer’s official website independently and call/email their HR desk to confirm your offer.',
  },
  {
    id: 'rf-4',
    title: 'Pressure to Pay Cash or to a Personal Bank / Mobile Wallet',
    explanation:
      'Scammers demand urgent cash deposits or transfers to personal accounts with "limited seats closing tonight" tactics.',
    safeAlternative: 'Pay visa fees directly on official embassy/government portals and insist on official bank receipts.',
  },
  {
    id: 'rf-5',
    title: 'Refusing to Share Your Portal Login or Application Reference Number',
    explanation:
      'Dishonest agents hide your IRCC GCKey, ImmiAccount, or university portal credentials so you cannot see real rejections or inflated fee receipts.',
    safeAlternative: 'Always use your own email address and retain full login access to every official application.',
  },
  {
    id: 'rf-6',
    title: 'Suggesting “Fake Bank Statements” or “Tourist Visa to Work”',
    explanation:
      'Forged financial documents trigger 5–10 year immigration bans across Five Eyes and Schengen countries. Converting a tourist visa to work is illegal in most destinations.',
    safeAlternative: 'Apply only through valid work or study streams you genuinely qualify for—or close your skill gap first.',
  },
];
