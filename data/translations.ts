import { CurrencyCode, LanguageCode } from './types';

export const CURRENCY_RATES: Record<
  CurrencyCode,
  { symbol: string; name: string; rateFromUSD: number }
> = {
  USD: { symbol: '$', name: 'US Dollar', rateFromUSD: 1 },
  BDT: { symbol: '৳', name: 'Bangladeshi Taka', rateFromUSD: 121.5 },
  INR: { symbol: '₹', name: 'Indian Rupee', rateFromUSD: 85.2 },
  EUR: { symbol: '€', name: 'Euro', rateFromUSD: 0.92 },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', rateFromUSD: 1.4 },
  AUD: { symbol: 'A$', name: 'Australian Dollar', rateFromUSD: 1.54 },
};

export function formatCurrency(amountUSD: number, currency: CurrencyCode): string {
  const info = CURRENCY_RATES[currency];
  const converted = Math.round(amountUSD * info.rateFromUSD);
  return `${info.symbol}${converted.toLocaleString('en-US')}`;
}

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    navHome: string;
    navExplore: string;
    navEligibility: string;
    navTracker: string;
    navCost: string;
    navCv: string;
    navVerify: string;
    navTraining: string;
    navPartners: string;
    nationalityLabel: string;
    currentLocationLabel: string;
    studentTrack: string;
    workerTrack: string;
    allTracks: string;
    heroHeadline: string;
    heroSubheading: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    availableForYou: string;
    lastUpdated: string;
    officialSources: string;
    documentChecklist: string;
    quickCriteria: string;
    costBreakdown: string;
    audioVideoGuide: string;
    addToTracker: string;
    inYourTracker: string;
    viewFullGuide: string;
    stepByStepProcess: string;
    missingSkillsHint: string;
  }
> = {
  en: {
    navHome: 'Overview',
    navExplore: 'Explore Pathways',
    navEligibility: 'Eligibility Check',
    navTracker: 'My Tracker',
    navCost: 'Cost Estimator',
    navCv: 'CV Builder',
    navVerify: 'Verify & Safety',
    navTraining: 'Training Centers',
    navPartners: 'Verified Partners',
    nationalityLabel: 'Nationality',
    currentLocationLabel: 'Current Location',
    studentTrack: 'Student Pathways',
    workerTrack: 'Skilled Worker Pathways',
    allTracks: 'All Pathways',
    heroHeadline: 'Clear, verified routes to study or work abroad—without middlemen.',
    heroSubheading:
      'Filter official university and skilled trade pathways by your passport and current country. See real government fees, document checklists, and verified employers on one clean page.',
    heroPrimaryCta: 'Check Your Eligibility',
    heroSecondaryCta: 'Explore All Pathways',
    availableForYou: 'Active pathways matching your profile',
    lastUpdated: 'Last updated',
    officialSources: 'Official Government Sources',
    documentChecklist: 'Required Document Checklist',
    quickCriteria: 'Eligibility Criteria at a Glance',
    costBreakdown: 'Transparent Official Cost Breakdown',
    audioVideoGuide: '1–2 Min Audio & Visual Guide',
    addToTracker: 'Save & Start Tracker',
    inYourTracker: 'Open in My Tracker',
    viewFullGuide: 'Read Step-by-Step Guide',
    stepByStepProcess: 'Step-by-Step Application Roadmap',
    missingSkillsHint: 'Need to meet a language or trade requirement?',
  },
  bn: {
    navHome: 'হোম',
    navExplore: 'সকল পথ খুঁজুন',
    navEligibility: 'যোগ্যতা যাচাই',
    navTracker: 'আমার প্রস্তুতি',
    navCost: 'খরচ হিসাব',
    navCv: 'আন্তর্জাতিক সিভি',
    navVerify: 'ভিসা ও নিরাপত্তা যাচাই',
    navTraining: 'প্রশিক্ষণ কেন্দ্র',
    navPartners: 'বৈধ এজেন্সি ও নিয়োগদাতা',
    nationalityLabel: 'নাগরিকত্ব',
    currentLocationLabel: 'বর্তমান অবস্থান',
    studentTrack: 'শিক্ষার্থী ভিসা',
    workerTrack: 'দক্ষ কর্মী ভিসা',
    allTracks: 'সকল পথ',
    heroHeadline: 'দালাল ছাড়াই বিদেশে পড়াশোনা ও দক্ষ কাজের সঠিক ও যাচাইকৃত নির্দেশিকা।',
    heroSubheading:
      'আপনার পাসপোর্ট এবং বর্তমান দেশ অনুযায়ী সরকারিভাবে অনুমোদিত বিশ্ববিদ্যালয় ও দক্ষ কাজের সুযোগ দেখুন। আসল সরকারি ফি, কাগজপত্রের তালিকা এবং ধাপে ধাপে নিয়ম এক পেজেই।',
    heroPrimaryCta: 'আপনার যোগ্যতা যাচাই করুন',
    heroSecondaryCta: 'সকল পথ দেখুন',
    availableForYou: 'আপনার প্রোফাইলের জন্য উপযোগী পথসমূহ',
    lastUpdated: 'সর্বশেষ হালনাগাদ',
    officialSources: 'অফিশিয়াল সরকারি সূত্র',
    documentChecklist: 'প্রয়োজনীয় কাগজপত্রের তালিকা',
    quickCriteria: 'এক নজরে যোগ্যতার শর্তাবলী',
    costBreakdown: 'স্বচ্ছ সরকারি খরচের হিসাব',
    audioVideoGuide: '১–২ মিনিটের অডিও ও ভিজ্যুয়াল গাইড',
    addToTracker: 'প্রস্তুতি ট্র্যাকারে যুক্ত করুন',
    inYourTracker: 'আমার ট্র্যাকারে দেখুন',
    viewFullGuide: 'সম্পূর্ণ নির্দেশিকা পড়ুন',
    stepByStepProcess: 'ধাপে ধাপে আবেদন প্রক্রিয়া',
    missingSkillsHint: 'ভাষা বা কাজের সার্টিফিকেট প্রয়োজন?',
  },
  hi: {
    navHome: 'होम',
    navExplore: 'मार्ग खोजें',
    navEligibility: 'पात्रता जांच',
    navTracker: 'मेरा ट्रैकर',
    navCost: 'खर्च कैलकुलेटर',
    navCv: 'इंटरनेशनल सीवी',
    navVerify: 'वीज़ा सत्यापन और सुरक्षा',
    navTraining: 'प्रशिक्षण केंद्र',
    navPartners: 'प्रमाणित एजेंसियां',
    nationalityLabel: 'नागरिकता',
    currentLocationLabel: 'वर्तमान स्थान',
    studentTrack: 'छात्र मार्ग (Study)',
    workerTrack: 'कुशल कामगार (Work)',
    allTracks: 'सभी मार्ग',
    heroHeadline: 'बिना किसी बिचौलिए के विदेश में पढ़ाई और कुशल काम का स्पष्ट, प्रमाणित रास्ता।',
    heroSubheading:
      'अपने पासपोर्ट और वर्तमान देश के अनुसार आधिकारिक विश्वविद्यालय और कुशल ट्रेड मार्ग फ़िल्टर करें। वास्तविक सरकारी शुल्क, दस्तावेज़ सूची और प्रमाणित नियोक्ता एक ही पेज पर देखें।',
    heroPrimaryCta: 'अपनी पात्रता जांचें',
    heroSecondaryCta: 'सभी मार्ग देखें',
    availableForYou: 'आपकी प्रोफ़ाइल के अनुसार सक्रिय मार्ग',
    lastUpdated: 'अंतिम अपडेट',
    officialSources: 'आधिकारिक सरकारी स्रोत',
    documentChecklist: 'आवश्यक दस्तावेज़ चेकलिस्ट',
    quickCriteria: 'एक नज़र में पात्रता मानदंड',
    costBreakdown: 'पारदर्शी आधिकारिक खर्च विवरण',
    audioVideoGuide: '1–2 मिनट ऑडियो और विजुअल गाइड',
    addToTracker: 'ट्रैकर में सेव करें',
    inYourTracker: 'मेरे ट्रैकर में खोलें',
    viewFullGuide: 'पूरी गाइड पढ़ें',
    stepByStepProcess: 'चरण-दर-चरण आवेदन रोडमैप',
    missingSkillsHint: 'भाषा या ट्रेड सर्टिफिकेट की आवश्यकता है?',
  },
};
