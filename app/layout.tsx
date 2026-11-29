import type { Metadata } from 'next';
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import AppShell from '@/components/AppShell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PathwayBridge — Verified Global Study & Skilled Work Portal',
  description:
    'Verified global migration, study abroad, and skilled work pathway portal connecting students and skilled workers across Asia with official requirements, costs, and step-by-step preparation tools.',
  openGraph: {
    title: 'PathwayBridge — Verified Global Study & Skilled Work Portal',
    description:
      'Verified global migration, study abroad, and skilled work pathway portal connecting students and skilled workers across Asia with official requirements, costs, and step-by-step preparation tools.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PathwayBridge — Verified Global Study & Skilled Work Portal',
    description:
      'Verified global migration, study abroad, and skilled work pathway portal connecting students and skilled workers across Asia with official requirements, costs, and step-by-step preparation tools.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased"
      >
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
