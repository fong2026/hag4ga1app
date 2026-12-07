import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HakkaCommute｜通勤五分鐘，客語天天進步',
  description: '為忙碌上班族打造的客語微學習日常。',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'HakkaCommute' },
};
export const viewport: Viewport = { themeColor: '#f8f7f2', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
